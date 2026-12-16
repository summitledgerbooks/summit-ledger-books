import {
  FORBIDDEN_GROUP_NAME,
  NEWSLETTER_GROUP_ID,
  NEWSLETTER_GROUP_NAME,
  QUIZ_GROUP_ID,
  QUIZ_GROUP_NAME,
  buildSubmission,
  validateLeadInput,
} from "../../src/lib/books-checkup.mjs";

const MAILERLITE_API = "https://connect.mailerlite.com/api";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_POSTS = 8;
const hits = new Map();

export function resetRateLimit() {
  hits.clear();
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function isProduction() {
  return process.env.CONTEXT === "production";
}

function clientIp(request) {
  const netlifyIp = request.headers.get("x-nf-client-connection-ip");
  if (netlifyIp) return netlifyIp.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_POSTS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function redact(text, apiKey) {
  const raw = typeof text === "string" ? text : "";
  return apiKey ? raw.replaceAll(apiKey, "[redacted]") : raw;
}

async function readPayload(request) {
  const text = await request.text();
  if (text.length > 30000) return { error: "That submission is too large.", status: 413 };
  const type = request.headers.get("content-type") || "";
  try {
    if (type.includes("application/json")) {
      const data = JSON.parse(text || "{}");
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        return { error: "The submission could not be read.", status: 400 };
      }
      return { data };
    }
    const params = new URLSearchParams(text);
    const answers = {};
    for (let index = 1; index <= 10; index += 1) answers[`q${index}`] = params.get(`q${index}`) || "";
    return {
      data: {
        firstName: params.get("first-name") || params.get("firstName") || "",
        email: params.get("email") || "",
        phone: params.get("phone") || "",
        answers,
        "bot-field": params.get("bot-field") || "",
      },
    };
  } catch (error) {
    console.error("Could not read the quiz submission.", error);
    return { error: "The submission could not be read.", status: 400 };
  }
}

async function mailerlite(apiKey, path, options = {}) {
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    Accept: "application/json",
  };
  if (options.body) headers["Content-Type"] = "application/json";
  return fetch(`${MAILERLITE_API}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body,
    signal: AbortSignal.timeout(8000),
  });
}

async function listAll(apiKey, resource) {
  const items = [];
  for (let page = 1; page <= 5; page += 1) {
    const response = await mailerlite(apiKey, `/${resource}?limit=1000&page=${page}`);
    if (!response.ok) {
      const detail = redact(await response.text(), apiKey).slice(0, 500);
      throw new Error(`MailerLite ${resource} list failed with status ${response.status}: ${detail}`);
    }
    const body = await response.json();
    const batch = Array.isArray(body.data) ? body.data : [];
    items.push(...batch);
    const last = Number(body.meta?.last_page || 1);
    if (page >= last || batch.length === 0) break;
  }
  return items;
}

function filterFields(wanted, existing) {
  const byKey = new Map(existing.map((field) => [field.key, field]));
  const fields = {};
  const skipped = [];
  for (const [key, value] of Object.entries(wanted)) {
    const meta = byKey.get(key);
    const emptySecond = key === "quiz_second_mistake" && (value == null || value === "");
    if (!emptySecond && (value == null || value === "")) continue;
    if (!meta) {
      skipped.push(key);
      continue;
    }
    if (emptySecond) {
      fields[key] = "";
      continue;
    }
    fields[key] = meta.type === "date" ? String(value).slice(0, 10) : String(value);
  }
  if (skipped.length) {
    console.error(`MailerLite fields not on the account, not sent: ${skipped.join(", ")}`);
  }
  return fields;
}

function stripRejectedFields(fields, detail) {
  let parsed;
  try {
    parsed = JSON.parse(detail);
  } catch {
    return null;
  }
  const errors = parsed?.errors;
  if (!errors || typeof errors !== "object") return null;
  const next = { ...fields };
  let removed = false;
  for (const key of Object.keys(errors)) {
    const match = key.match(/^fields\.(.+)$/);
    if (match && Object.prototype.hasOwnProperty.call(next, match[1])) {
      delete next[match[1]];
      removed = true;
    }
  }
  return removed ? next : null;
}

const DEFAULT_GROUP_IDS = {
  [QUIZ_GROUP_NAME]: QUIZ_GROUP_ID,
  [NEWSLETTER_GROUP_NAME]: NEWSLETTER_GROUP_ID,
};

function fallbackGroupId(name, envName) {
  return (process.env[envName] || "").trim() || DEFAULT_GROUP_IDS[name];
}

async function resolveGroups(apiKey) {
  const wanted = [
    { name: QUIZ_GROUP_NAME, env: "MAILERLITE_QUIZ_GROUP_ID" },
    { name: NEWSLETTER_GROUP_NAME, env: "MAILERLITE_NEWSLETTER_GROUP_ID" },
  ];
  let all = null;
  try {
    all = await listAll(apiKey, "groups");
  } catch (error) {
    console.error("MailerLite group lookup failed. Using default group ids.", error);
  }

  const resolved = [];
  for (const item of wanted) {
    if (item.name === FORBIDDEN_GROUP_NAME) continue;
    const fallback = fallbackGroupId(item.name, item.env);
    if (!all) {
      resolved.push({ name: item.name, id: fallback });
      continue;
    }
    const byName = all.find((group) => group.name === item.name);
    if (byName && byName.name !== FORBIDDEN_GROUP_NAME) {
      resolved.push({ name: item.name, id: String(byName.id) });
      continue;
    }
    const byId = all.find((group) => String(group.id) === fallback);
    if (byId && (byId.name === FORBIDDEN_GROUP_NAME || byId.name !== item.name)) {
      console.error(
        `MailerLite group "${item.name}" was not found, and id ${fallback} is named "${byId.name}". Not assigning it.`,
      );
      continue;
    }
    console.error(`MailerLite group "${item.name}" was not found by name. Using default id ${fallback}.`);
    resolved.push({ name: item.name, id: fallback });
  }
  return resolved;
}

async function upsertSubscriber(apiKey, email, fields) {
  let payloadFields = fields;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const response = await mailerlite(apiKey, "/subscribers", {
      method: "POST",
      body: JSON.stringify({ email, fields: payloadFields }),
    });
    if (response.status === 200 || response.status === 201) {
      const body = await response.json();
      return body.data || null;
    }
    const detail = await response.text();
    if (response.status === 422 && attempt === 0) {
      const stripped = stripRejectedFields(payloadFields, detail);
      if (stripped) {
        console.error(`MailerLite rejected some fields. Retrying without them. ${redact(detail, apiKey).slice(0, 500)}`);
        payloadFields = stripped;
        continue;
      }
    }
    console.error(
      `MailerLite subscribe failed with status ${response.status}: ${redact(detail, apiKey).slice(0, 500)}`,
    );
    return null;
  }
  return null;
}

async function assignGroup(apiKey, subscriberId, group) {
  if (group.name === FORBIDDEN_GROUP_NAME) {
    console.error(`Refusing to assign "${FORBIDDEN_GROUP_NAME}".`);
    return;
  }
  const response = await mailerlite(apiKey, `/subscribers/${subscriberId}/groups/${group.id}`, {
    method: "POST",
  });
  if (response.ok) return;
  const detail = redact(await response.text(), apiKey).slice(0, 500);
  console.error(`MailerLite could not assign "${group.name}": status ${response.status}: ${detail}`);
}

async function deliverMailerlite(apiKey, email, wantedFields) {
  let fields = { ...wantedFields };
  try {
    const existing = await listAll(apiKey, "fields");
    fields = filterFields(wantedFields, existing);
  } catch (error) {
    console.error("MailerLite field lookup failed. Sending quiz fields and dropping any the account rejects.", error);
  }

  const subscriber = await upsertSubscriber(apiKey, email, fields);
  if (!subscriber?.id) return { ok: false, doubleOptIn: false };

  let groups = [];
  try {
    groups = await resolveGroups(apiKey);
  } catch (error) {
    console.error("MailerLite group lookup failed.", error);
  }
  for (const group of groups) {
    try {
      await assignGroup(apiKey, subscriber.id, group);
    } catch (error) {
      console.error(`MailerLite group assign threw for "${group.name}".`, error);
    }
  }
  return { ok: true, doubleOptIn: subscriber.status === "unconfirmed" };
}

function siteOrigin() {
  return process.env.DEPLOY_PRIME_URL || process.env.URL || "";
}

async function saveToNetlifyForms(form) {
  const origin = siteOrigin().replace(/\/$/, "");
  if (!origin) {
    console.error("Netlify Forms skipped: URL is not set.");
    return false;
  }
  const response = await fetch(`${origin}/`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(form),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    console.error(`Netlify Forms submission failed with status ${response.status}.`);
    return false;
  }
  return true;
}

function dryRunPayload(submission) {
  const groups = submission.groups.map((group) => {
    const envName = group.name === QUIZ_GROUP_NAME ? "MAILERLITE_QUIZ_GROUP_ID" : "MAILERLITE_NEWSLETTER_GROUP_ID";
    return { name: group.name, id: (process.env[envName] || "").trim() || group.id };
  });
  return {
    mailerlite: {
      email: submission.form.email,
      fields: submission.fields,
      groups,
    },
    netlifyForm: submission.form,
  };
}

export default async function handler(request) {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
  }

  const payload = await readPayload(request);
  if (payload.error) return json({ ok: false, error: payload.error }, payload.status);

  const bot = String(payload.data["bot-field"] ?? payload.data.botField ?? "").trim();
  if (bot) return json({ ok: true });

  if (rateLimited(clientIp(request))) {
    return json({ ok: false, error: "Please wait a few minutes and try again." }, 429);
  }

  const lead = validateLeadInput(payload.data);
  if (!lead.ok) return json({ ok: false, error: lead.error }, 400);

  const submission = buildSubmission(lead.value, new Date());

  if (!isProduction()) {
    return json({ ok: true, dryRun: true, doubleOptIn: false, payload: dryRunPayload(submission) });
  }

  let mailerliteOk = false;
  let doubleOptIn = false;
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!apiKey) {
    console.error("MailerLite skipped: MAILERLITE_API_KEY is not set.");
  } else {
    try {
      const delivered = await deliverMailerlite(apiKey, lead.value.email, submission.fields);
      mailerliteOk = delivered.ok;
      doubleOptIn = delivered.doubleOptIn;
    } catch (error) {
      console.error("MailerLite subscribe threw.", error);
    }
  }

  let formOk = false;
  try {
    formOk = await saveToNetlifyForms(submission.form);
  } catch (error) {
    console.error("Netlify Forms submission threw.", error);
  }

  if (!mailerliteOk && !formOk) {
    return json({ ok: false, error: "Something went wrong. Please try again." }, 502);
  }
  return json({ ok: true, doubleOptIn });
}
