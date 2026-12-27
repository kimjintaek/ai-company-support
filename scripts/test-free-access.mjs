import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {createServer} from "node:net";

const files = [
  "app/page.tsx", "app/policy-fund/page.tsx", "app/diagnosis/page.tsx",
  "app/documents/page.tsx", "app/components/RegistrationComplete.tsx",
  "app/preview/registration-complete/page.tsx", "app/layout.tsx", "app/terms/page.tsx",
];
for (const path of files) {
  const code = readFileSync(path, "utf8");
  assert.doesNotMatch(code, /49,000원|53,900원|4,900원|이용권 결제|계좌번호 복사|입금완료 · 관리자 확인 요청/, path);
}
const docs = readFileSync("app/documents/page.tsx", "utf8");
assert.doesNotMatch(docs, /handlePaymentRequest|\.from\("payment_requests"\)\.insert/);
assert.match(docs, /activeLicense\?\.status === "활성"/);
assert.match(docs, /if \(licenseStatus !== "활성"\)/);
assert.match(docs, /paymentRequestStatus === "입금확인요청"/);
assert.match(docs, /router\.push\("\/result"\)/);
assert.match(docs, /\.upload\(/);
const registration = readFileSync("app/diagnosis/page.tsx", "utf8");
assert.match(registration, /pendingConsentVersion = SERVICE_TERMS_VERSION/);
assert.match(registration, /consentVersion = SERVICE_TERMS_VERSION/);
assert.match(readFileSync("app/terms/page.tsx", "utf8"), /종전 계약 조건에 따라 유지/);
assert.match(readFileSync("app/components/FounderEntry.tsx", "utf8"), /NEXT_PUBLIC_DAON_FOUNDER_READY !== "true"\) return null/);

const reservation = createServer();
reservation.listen(0, "127.0.0.1");
await once(reservation, "listening");
const port = reservation.address().port;
await new Promise(resolve => reservation.close(resolve));
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], {
  stdio: "ignore",
  env: {...process.env, NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co", NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "synthetic_key"},
});
const exited = once(child, "exit");
const get = path => fetch("http://127.0.0.1:" + port + path, {signal: AbortSignal.timeout(5000)});
try {
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try { if ((await get("/")).ok) { ready = true; break; } } catch {}
    await new Promise(r => setTimeout(r, 250));
  }
  assert.ok(ready, "Built server failed to start");
  const expected = {
    "/": "무료 기업정보 등록 및 문의",
    "/policy-fund": "연간 이용료 없음",
    "/diagnosis": "무료 기업정보 등록",
    "/preview/registration-complete": "미리보기입니다.",
    "/terms": "종전 계약 조건에 따라 유지",
    "/login": "고객 로그인",
    "/documents": "자료 제출 정보를 확인하는 중입니다",
    "/result": "진단결과를 확인하는 중입니다",
  };
  for (const [path, label] of Object.entries(expected)) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(label), path + ": " + label);
    assert.doesNotMatch(html, /49,000원|53,900원|이용권 결제|계좌번호 복사/, path);
    if (path !== "/terms") assert.doesNotMatch(html, /https:\/\/daon-founder\.vercel\.app\//, path + " Founder link must be inactive");
  }
  console.log("PASS: 8 built routes; no customer payment CTA; legacy upload gate, payment history and consent version preserved in source.");
} finally {
  child.kill();
  await exited;
}
