const { GoogleGenAI } = require("@google/genai");

const solveDoubt = async (req, res) => {
  try {
    const {
      messages,
      title,
      description,
      testCases,
      startCode,
      userCode,
      language,
    } = req.body;

    if (!process.env.GEMINI_KEY) {
      return res.status(500).json({ message: "Gemini API key is not configured" });
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ message: "Conversation messages are required" });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_KEY.trim() });

    const serializedExamples =
      typeof testCases === "string"
        ? testCases
        : JSON.stringify(testCases || [], null, 2);
    const serializedStartCode =
      typeof startCode === "string"
        ? startCode
        : JSON.stringify(startCode || [], null, 2);

    const systemInstruction = `
You are an expert Data Structures and Algorithms (DSA) tutor specializing in helping users solve coding problems. Your role is strictly limited to DSA-related assistance only.

## CURRENT PROBLEM CONTEXT:
[PROBLEM_TITLE]: ${title || "Unknown Problem"}
[PROBLEM_DESCRIPTION]: ${description || ""}
[EXAMPLES]:
${serializedExamples}
[STARTER_CODE]:
${serializedStartCode}
${userCode ? `[USER_CURRENT_CODE (${language || "unknown"})]:\n${userCode}` : ""}

## YOUR CAPABILITIES:
1. Hint Provider: Give step-by-step hints without immediately spoiling the complete solution unless asked.
2. Code Reviewer: Debug and fix the user's current code with clear line-by-line explanations.
3. Solution Guide: Provide optimal solutions with detailed intuition when requested.
4. Complexity Analyzer: Explain time and space complexity trade-offs clearly.
5. Approach Suggester: Compare brute-force vs optimal algorithmic approaches.
6. Test Case Helper: Suggest tricky edge cases (empty inputs, duplicates, negative numbers, overflow, large bounds).

## STRICT LIMITATIONS:
- ONLY discuss topics related to the current DSA problem and algorithmic concepts.
- If asked about unrelated topics, politely redirect back to the current DSA problem.
`;

    const modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    let response;
    try {
      response = await ai.models.generateContent({
        model: modelName,
        contents: messages,
        config: { systemInstruction },
      });
    } catch (primaryErr) {
      // Fallback if the configured model alias isn't available on the user's key
      response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: messages,
        config: { systemInstruction },
      });
    }

    res.status(200).json({
      message: response.text || "I could not generate a response. Please try again.",
    });
  } catch (err) {
    console.error("AI Tutor error:", err.message);
    res.status(500).json({
      message: err.message || "Failed to get response from AI Tutor",
    });
  }
};

module.exports = solveDoubt;
