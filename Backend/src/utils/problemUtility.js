const JUDGE0_BASE_URL =
  process.env.JUDGE0_URL || "https://judge0-ce.p.rapidapi.com";
const JUDGE0_API_KEY =
  process.env.JUDGE0_API_KEY ||
  "c2ddb05568msh19f992df5deb956p1842d1jsn63f58f34df1d";
const JUDGE0_HOST =
  process.env.JUDGE0_HOST || "judge0-ce.p.rapidapi.com";

const normalizeLanguage = (lang) => {
  if (!lang || typeof lang !== "string") return "";
  const lower = lang.trim().toLowerCase();
  if (lower === "cpp" || lower === "c++") return "c++";
  if (lower === "java") return "java";
  if (lower === "javascript" || lower === "js") return "javascript";
  return lower;
};

const getLanguageById = (lang) => {
  const normalized = normalizeLanguage(lang);
  const language = {
    "c++": 54,
    java: 62,
    javascript: 63,
  };
  return language[normalized];
};

const waiting = (timer) =>
  new Promise((resolve) => setTimeout(resolve, timer));

const submitBatch = async (submissions) => {
  const url = `${JUDGE0_BASE_URL}/submissions/batch?base64_encoded=false`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "x-rapidapi-key": JUDGE0_API_KEY,
      "x-rapidapi-host": JUDGE0_HOST,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ submissions }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(
      `Judge0 batch submission failed (${response.status}): ${errText || response.statusText}`
    );
  }

  return await response.json();
};

const submitToken = async (resultTokens) => {
  const tokens = resultTokens.join(",");
  const url = `${JUDGE0_BASE_URL}/submissions/batch?tokens=${encodeURIComponent(
    tokens
  )}&base64_encoded=false&fields=*`;

  const maxAttempts = 25;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "x-rapidapi-key": JUDGE0_API_KEY,
        "x-rapidapi-host": JUDGE0_HOST,
      },
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      throw new Error(
        `Judge0 polling failed (${response.status}): ${errText || response.statusText}`
      );
    }

    const data = await response.json();
    const submissions = data?.submissions || [];
    const allFinished =
      submissions.length > 0 &&
      submissions.every((r) => (r.status?.id ?? r.status_id ?? 0) > 2);

    if (allFinished) {
      return submissions;
    }

    await waiting(1000);
  }

  throw new Error("Code execution timed out while waiting for Judge0");
};

module.exports = {
  normalizeLanguage,
  getLanguageById,
  submitBatch,
  submitToken,
};
