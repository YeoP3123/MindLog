const BASE_URL =
  "https://ebdtcewmurxnhie57ppaazfroe0uhbuf.lambda-url.us-west-1.on.aws";

// =========================
// 1) 분석 요청
// =========================
export async function analyzeDiary(text: string) {
  const response = await fetch(`${BASE_URL}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  return response.json();
}

// =========================
// 2) 저장
// =========================
export async function saveDiary(data: any) {
  const response = await fetch(`${BASE_URL}/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return response.json();
}

// =========================
// 3) 히스토리 조회
// =========================
export async function fetchHistory() {
  const response = await fetch(`${BASE_URL}/history`);
  return response.json();
}
