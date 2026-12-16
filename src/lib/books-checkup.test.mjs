import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import handler, { resetRateLimit } from "../../netlify/functions/quiz-submit.mjs";
import {
  CLEAN_RESULT_NAME,
  FORBIDDEN_GROUP_NAME,
  MISTAKES,
  NEWSLETTER_GROUP_ID,
  NEWSLETTER_GROUP_NAME,
  QUESTIONS,
  QUIZ_GROUP_ID,
  QUIZ_GROUP_NAME,
  REPORTS,
  applyMistakeRules,
  buildSubmission,
  rankMistakes,
  scoreAnswers,
  secondaryLine,
} from "./books-checkup.mjs";

const NAMES = [
  "Mixed personal and business money",
  "No tracking by property or deal",
  "Purchases and closings recorded as one wire",
  "Repairs and improvements mixed, and contractor payments not tracked",
  "Books behind, with no monthly close",
  "Clean books result",
];

const PATHS = {
  M1: { q1: "A", q2: "C", q3: "A", q4: "A", q5: "A", q6: "D", q7: "A", q8: "A", q9: "A", q10: "A" },
  M2: { q1: "A", q2: "D", q3: "C", q4: "A", q5: "A", q6: "A", q7: "C", q8: "A", q9: "A", q10: "B" },
  M3: { q1: "B", q2: "C", q3: "A", q4: "A", q5: "A", q6: "A", q7: "A", q8: "B", q9: "A", q10: "C" },
  M4: { q1: "A", q2: "C", q3: "A", q4: "A", q5: "A", q6: "A", q7: "A", q8: "A", q9: "D", q10: "D" },
  M5: { q1: "A", q2: "E", q3: "A", q4: "C", q5: "C", q6: "A", q7: "A", q8: "A", q9: "A", q10: "E" },
  clean: { q1: "A", q2: "C", q3: "A", q4: "A", q5: "A", q6: "A", q7: "A", q8: "A", q9: "A", q10: "G" },
  singleProperty: { q1: "A", q2: "B", q3: "C", q4: "A", q5: "A", q6: "D", q7: "D", q8: "A", q9: "A", q10: "G" },
  singlePropertyHeadache: { q1: "A", q2: "B", q3: "C", q4: "A", q5: "A", q6: "A", q7: "D", q8: "A", q9: "A", q10: "B" },
  tieHeadache: { q1: "A", q2: "C", q3: "A", q4: "A", q5: "A", q6: "C", q7: "A", q8: "A", q9: "A", q10: "E" },
  tieOrder: { q1: "A", q2: "C", q3: "A", q4: "A", q5: "B", q6: "C", q7: "A", q8: "A", q9: "A", q10: "G" },
};

function lead(answers, extra = {}) {
  return buildSubmission(
    {
      firstName: extra.firstName ?? "Ada",
      email: extra.email ?? "ada@example.com",
      phone: extra.phone ?? "",
      answers,
    },
    new Date("2026-12-16T18:00:00Z"),
  );
}

test("mistake names are the full email labels", () => {
  assert.deepEqual(Object.values(MISTAKES), NAMES.slice(0, 5));
  assert.equal(CLEAN_RESULT_NAME, "Clean books result");
  for (const name of Object.values(MISTAKES)) assert.equal(NAMES.includes(name), true);
});

test("each report path names the right mistake", () => {
  for (const code of ["M1", "M2", "M3", "M4", "M5"]) {
    const scored = scoreAnswers(PATHS[code]);
    assert.equal(scored.top, code, code);
    assert.equal(scored.secondary, null, code);
    const submission = lead(PATHS[code]);
    assert.equal(submission.fields.quiz_top_mistake, MISTAKES[code]);
    assert.equal(submission.fields.quiz_second_mistake, "");
    assert.doesNotMatch(submission.fields.quiz_top_mistake, /^M[1-5]$/);
  }
});

test("clean books uses the clean result name and an empty second mistake", () => {
  const submission = lead(PATHS.clean);
  assert.equal(submission.result.clean, true);
  assert.equal(submission.fields.quiz_top_mistake, "Clean books result");
  assert.equal(submission.fields.quiz_second_mistake, "");
  assert.match(submission.form.message, /Top mistake: Clean books result \(0 pts\)/);
  assert.match(submission.form.message, /Second: none \(0 pts\)/);
  assert.equal(submission.form["second-mistake"], "none (0 pts)");
});

test("secondary mistake is the full name when it scores", () => {
  const submission = lead(PATHS.tieOrder);
  assert.equal(submission.result.top, "M5");
  assert.equal(submission.result.secondary, "M1");
  assert.equal(submission.fields.quiz_top_mistake, MISTAKES.M5);
  assert.equal(submission.fields.quiz_second_mistake, MISTAKES.M1);
  assert.equal(secondaryLine("M1"), `Second on the list: ${MISTAKES.M1}. Once the first one is handled, this is the next place I'd look.`);
});

test("single property rule caps M2 unless the headache is M2", () => {
  const capped = applyMistakeRules({ M1: 2, M2: 4, M3: 0, M4: 0, M5: 0 }, { singleProperty: true, headache: "M5" });
  assert.equal(capped.M2, 1);
  assert.equal(rankMistakes(capped, "M5")[0], "M1");
  const kept = applyMistakeRules({ M1: 0, M2: 4, M3: 0, M4: 0, M5: 0 }, { singleProperty: true, headache: "M2" });
  assert.equal(kept.M2, 4);

  const real = scoreAnswers(PATHS.singleProperty);
  assert.equal(real.singleProperty, true);
  assert.equal(real.scores.M2, 1);
  assert.equal(real.top, "M1");
  assert.equal(real.secondary, "M2");

  const exception = scoreAnswers(PATHS.singlePropertyHeadache);
  assert.equal(exception.scores.M2, 3);
  assert.equal(exception.top, "M2");
});

test("a headache wins a tie, then the fixed order", () => {
  const headache = scoreAnswers(PATHS.tieHeadache);
  assert.equal(headache.scores.M1, 2);
  assert.equal(headache.scores.M5, 2);
  assert.equal(headache.top, "M5");
  assert.equal(headache.secondary, "M1");

  const ordered = scoreAnswers(PATHS.tieOrder);
  assert.equal(ordered.top, "M5");
  assert.equal(ordered.secondary, "M1");
});

test("fit score bands and overrides", () => {
  const hot = lead(
    { q1: "A", q2: "E", q3: "C", q4: "A", q5: "F", q6: "A", q7: "A", q8: "A", q9: "A", q10: "A" },
    { phone: "385-450-2276" },
  );
  assert.equal(hot.fit.points, 9);
  assert.equal(hot.fit.band, "hot");
  assert.equal(hot.fields.quiz_fit, "hot");
  assert.equal(hot.fields.phone, "385-450-2276");

  const capped = lead(
    { q1: "E", q2: "E", q3: "C", q4: "A", q5: "F", q6: "A", q7: "A", q8: "A", q9: "A", q10: "A" },
    { phone: "385-450-2276" },
  );
  assert.equal(capped.fit.points, 9);
  assert.equal(capped.fit.band, "warm");

  const starting = lead(
    { q1: "F", q2: "A", q3: "D", q4: "A", q5: "F", q6: "A", q7: "A", q8: "E", q9: "E", q10: "A" },
    { phone: "385-450-2276" },
  );
  assert.equal(starting.fit.points, 6);
  assert.equal(starting.fit.band, "cool");

  const bookkeeper = lead(
    { q1: "A", q2: "E", q3: "C", q4: "A", q5: "E", q6: "A", q7: "A", q8: "A", q9: "A", q10: "G" },
    { phone: "385-450-2276" },
  );
  assert.equal(bookkeeper.fit.points, 5);
  assert.equal(bookkeeper.fit.band, "cool");

  const warm = lead({ q1: "A", q2: "C", q3: "A", q4: "A", q5: "B", q6: "A", q7: "A", q8: "A", q9: "A", q10: "G" });
  assert.equal(warm.fit.points, 4);
  assert.equal(warm.fit.band, "warm");

  const cool = lead({ q1: "A", q2: "A", q3: "A", q4: "A", q5: "A", q6: "A", q7: "A", q8: "A", q9: "A", q10: "G" });
  assert.equal(cool.fit.points, 1);
  assert.equal(cool.fit.band, "cool");
  assert.equal(cool.fields.phone, undefined);
});

test("quiz answers stay inside a short text field and groups use the known ids", () => {
  let longest = 0;
  for (const question of QUESTIONS) {
    longest += Math.max(...question.options.map((option) => option.label.length)) + 8;
  }
  assert.ok(longest < 1000, longest);
  const submission = lead(PATHS.M1);
  assert.ok(submission.fields.quiz_answers.length <= 1000);
  assert.deepEqual(submission.groups, [
    { name: QUIZ_GROUP_NAME, id: QUIZ_GROUP_ID },
    { name: NEWSLETTER_GROUP_NAME, id: NEWSLETTER_GROUP_ID },
  ]);
  assert.equal(JSON.stringify(submission.groups).includes(FORBIDDEN_GROUP_NAME), false);
  assert.equal(submission.fields.quiz_type, "landlord");
  assert.equal(submission.fields.quiz_size, "2-4");
  assert.equal(submission.fields.quiz_software, "QBO");
  assert.equal(submission.fields.quiz_books_by, "self, current");
  assert.equal(submission.fields.quiz_headache, "M1");
  assert.equal(submission.fields.quiz_consent, "2026-12-16");
  assert.match(submission.form.subject, /^New quiz lead: Ada, Warm \(Mixed personal and business money\)$/);
});

test("report copy and blog links are present", () => {
  const openings = {
    M1: "The first thing I'd fix is mixed personal and business money.",
    M2: "The first thing I'd fix is tracking by property or deal.",
    M3: "The first thing I'd fix is how purchases and closings are recorded.",
    M4: "The first thing I'd fix is how repairs, improvements and contractor payments are tracked.",
    M5: "The first thing I'd fix is getting the books current and closing each month.",
    clean: "Your answers didn't point to one clear mistake. That's a good sign.",
  };
  for (const report of REPORTS) assert.equal(report.opening, openings[report.id]);
  const hrefs = JSON.stringify(REPORTS).match(/https:\/\/summitledgerbooks\.com\/blog\/[^"]+/g);
  for (const href of hrefs) {
    const slug = href.split("/blog/")[1].replace(/\/$/, "");
    assert.equal(existsSync(new URL(`../content/blog/${slug}.md`, import.meta.url)), true, slug);
  }
});

function request(body, { ip = "203.0.113.10", headers = {} } = {}) {
  return new Request("https://preview.example/.netlify/functions/quiz-submit", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-nf-client-connection-ip": ip,
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

const validBody = {
  firstName: "Ada",
  email: "ada@example.com",
  phone: "385-450-2276",
  answers: PATHS.M1,
  "bot-field": "",
};

test("preview submits dry-run the known groups and full mistake names", async () => {
  resetRateLimit();
  const previous = process.env.CONTEXT;
  process.env.CONTEXT = "deploy-preview";
  delete process.env.MAILERLITE_QUIZ_GROUP_ID;
  delete process.env.MAILERLITE_NEWSLETTER_GROUP_ID;
  globalThis.fetch = () => {
    throw new Error("preview called the network");
  };
  try {
    const response = await handler(request(validBody, { ip: "203.0.113.20" }));
    const data = await response.json();
    assert.equal(response.status, 200);
    assert.equal(data.ok, true);
    assert.equal(data.dryRun, true);
    assert.equal(data.doubleOptIn, false);
    assert.equal(data.payload.mailerlite.fields.quiz_top_mistake, "Mixed personal and business money");
    assert.equal(data.payload.mailerlite.fields.quiz_second_mistake, "");
    assert.equal(data.payload.mailerlite.fields.quiz_fit, "warm");
    assert.deepEqual(data.payload.mailerlite.groups, [
      { name: "Books Checkup Quiz", id: "207032745540453384" },
      { name: "Newsletter", id: "207032747779164060" },
    ]);
    assert.equal(JSON.stringify(data.payload).includes(FORBIDDEN_GROUP_NAME), false);
    assert.equal(data.payload.netlifyForm["form-name"], "books-checkup");
    assert.match(data.payload.netlifyForm.message, /Suggested questions for the call/);
  } finally {
    process.env.CONTEXT = previous;
    delete globalThis.fetch;
  }
});

test("branch deploys and a missing context also dry-run", async () => {
  resetRateLimit();
  globalThis.fetch = () => {
    throw new Error("non-production called the network");
  };
  try {
    process.env.CONTEXT = "branch-deploy";
    const branch = await handler(request(validBody, { ip: "203.0.113.21" }));
    assert.equal((await branch.json()).dryRun, true);
    delete process.env.CONTEXT;
    const local = await handler(request(validBody, { ip: "203.0.113.22" }));
    assert.equal((await local.json()).dryRun, true);
  } finally {
    delete process.env.CONTEXT;
    delete globalThis.fetch;
  }
});

test("a honeypot and an invalid email do not call the network", async () => {
  resetRateLimit();
  process.env.CONTEXT = "production";
  let calls = 0;
  globalThis.fetch = () => {
    calls += 1;
    throw new Error("should not be called");
  };
  try {
    const bot = await handler(request({ ...validBody, "bot-field": "spam" }, { ip: "203.0.113.23" }));
    const botBody = await bot.json();
    assert.equal(botBody.ok, true);
    assert.equal(botBody.dryRun, undefined);
    const bad = await handler(request({ ...validBody, email: "not-an-email" }, { ip: "203.0.113.24" }));
    assert.equal(bad.status, 400);
    assert.equal(calls, 0);
  } finally {
    delete process.env.CONTEXT;
    delete globalThis.fetch;
  }
});

test("production looks up groups by name and still falls back to the default ids", async () => {
  resetRateLimit();
  process.env.CONTEXT = "production";
  process.env.MAILERLITE_API_KEY = "test-token";
  process.env.URL = "https://summitledgerbooks.com";
  delete process.env.MAILERLITE_QUIZ_GROUP_ID;
  delete process.env.MAILERLITE_NEWSLETTER_GROUP_ID;
  const calls = [];
  globalThis.fetch = async (url, options = {}) => {
    const target = String(url);
    const type = options.headers?.["Content-Type"] || "";
    const body = options.body && type.includes("json") ? JSON.parse(options.body) : null;
    calls.push({ url: target, body, method: options.method || "GET" });
    if (target.includes("/fields")) {
      return Response.json({
        data: [
          { key: "name", type: "text" },
          { key: "phone", type: "text" },
          { key: "quiz_top_mistake", type: "text" },
          { key: "quiz_second_mistake", type: "text" },
          { key: "quiz_fit", type: "text" },
          { key: "quiz_consent", type: "date" },
        ],
        meta: { last_page: 1 },
      });
    }
    if (target.includes("/groups?")) {
      return Response.json({
        data: [
          { id: "111", name: "Free Templates" },
          { id: "999", name: "Books Checkup Quiz" },
          { id: "888", name: "Newsletter" },
        ],
        meta: { last_page: 1 },
      });
    }
    if (target.endsWith("/subscribers") && options.method === "POST") {
      return Response.json({ data: { id: "sub-1", status: "active" } }, { status: 201 });
    }
    if (target.includes("/subscribers/sub-1/groups/")) {
      return Response.json({ data: { id: "1" } });
    }
    if (target === "https://summitledgerbooks.com/") return new Response("ok");
    return new Response("unexpected", { status: 500 });
  };
  try {
    const response = await handler(request({ ...validBody, answers: PATHS.clean }, { ip: "203.0.113.25" }));
    const data = await response.json();
    assert.equal(data.ok, true);
    assert.equal(data.dryRun, undefined);
    const subscriber = calls.find((call) => call.url.endsWith("/subscribers") && call.method === "POST");
    assert.equal(subscriber.body.fields.quiz_top_mistake, "Clean books result");
    assert.equal(subscriber.body.fields.quiz_second_mistake, "");
    assert.equal(subscriber.body.fields.quiz_type, undefined);
    assert.equal(subscriber.body.groups, undefined);
    const assigned = calls.filter((call) => call.url.includes("/groups/")).map((call) => call.url);
    assert.deepEqual(assigned.sort(), [
      "https://connect.mailerlite.com/api/subscribers/sub-1/groups/888",
      "https://connect.mailerlite.com/api/subscribers/sub-1/groups/999",
    ]);
    assert.equal(assigned.some((url) => url.endsWith("/111")), false);
    assert.equal(calls.some((call) => call.url === "https://summitledgerbooks.com/"), true);
  } finally {
    delete process.env.CONTEXT;
    delete process.env.MAILERLITE_API_KEY;
    delete process.env.URL;
    delete globalThis.fetch;
  }
});

test("a missing group name uses the default id and does not assign Free Templates", async () => {
  resetRateLimit();
  process.env.CONTEXT = "production";
  process.env.MAILERLITE_API_KEY = "test-token";
  process.env.URL = "https://summitledgerbooks.com";
  process.env.MAILERLITE_QUIZ_GROUP_ID = "111";
  const calls = [];
  globalThis.fetch = async (url, options = {}) => {
    const target = String(url);
    calls.push(target);
    if (target.includes("/fields")) {
      return Response.json({ data: [{ key: "name", type: "text" }, { key: "quiz_top_mistake", type: "text" }], meta: { last_page: 1 } });
    }
    if (target.includes("/groups?")) {
      return Response.json({ data: [{ id: "111", name: "Free Templates" }], meta: { last_page: 1 } });
    }
    if (target.endsWith("/subscribers")) return Response.json({ data: { id: "sub-2", status: "unconfirmed" } }, { status: 201 });
    if (target.includes("/groups/")) return Response.json({ data: { id: "1" } });
    if (target === "https://summitledgerbooks.com/") return new Response("ok");
    return new Response("no", { status: 500 });
  };
  try {
    const response = await handler(request(validBody, { ip: "203.0.113.26" }));
    const data = await response.json();
    assert.equal(data.ok, true);
    assert.equal(data.doubleOptIn, true);
    assert.equal(calls.some((url) => url.endsWith("/groups/111")), false);
    assert.equal(calls.some((url) => url.endsWith(`/groups/${NEWSLETTER_GROUP_ID}`)), true);
    assert.equal(optionsUsed(calls, "/subscribers"), true);
  } finally {
    delete process.env.CONTEXT;
    delete process.env.MAILERLITE_API_KEY;
    delete process.env.URL;
    delete process.env.MAILERLITE_QUIZ_GROUP_ID;
    delete globalThis.fetch;
  }
});

function optionsUsed(calls, fragment) {
  return calls.some((url) => url.includes(fragment));
}

test("rate limiting rejects the ninth post from one address", async () => {
  resetRateLimit();
  delete process.env.CONTEXT;
  globalThis.fetch = () => {
    throw new Error("rate limit test called the network");
  };
  try {
    let last;
    for (let count = 0; count < 9; count += 1) {
      last = await handler(request(validBody, { ip: "203.0.113.50" }));
    }
    assert.equal(last.status, 429);
  } finally {
    delete globalThis.fetch;
    resetRateLimit();
  }
});
