const Problem = require("../models/Problem");
const Submission = require("../models/submission");
const {
  normalizeLanguage,
  getLanguageById,
  submitBatch,
  submitToken,
} = require("../utils/problemUtility");

function extractErrorDetail(test) {
  return (
    test.compile_output ||
    test.stderr ||
    test.message ||
    test.status?.description ||
    "Execution failed"
  );
}

const submitcode = async (req, res) => {
  try {
    const userId = req.result._id;
    const problemId = req.params.id;
    let { code, language } = req.body;

    if (!userId || !problemId || !code || !language) {
      return res.status(400).json({ message: "Code, language, and problem ID are required" });
    }

    language = normalizeLanguage(language);
    const languageId = getLanguageById(language);
    if (!languageId) {
      return res.status(400).json({ message: `Unsupported language: ${language}` });
    }

    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    const testSuite =
      problem.hiddenTestCase && problem.hiddenTestCase.length > 0
        ? problem.hiddenTestCase
        : problem.visiableTestCase;

    const submittedresult = await Submission.create({
      language,
      userId,
      code,
      problemId,
      status: "pending",
      testCasesTotal: testSuite.length,
    });

    const submissions = testSuite.map((testcase) => ({
      source_code: code,
      language_id: languageId,
      stdin: testcase.input,
      expected_output: testcase.output,
    }));

    let testresult;
    try {
      const submitResult = await submitBatch(submissions);
      const resultTokens = submitResult.map((value) => value.token);
      testresult = await submitToken(resultTokens);
    } catch (execErr) {
      submittedresult.status = "error";
      submittedresult.errorMessage = execErr.message;
      await submittedresult.save();
      return res.status(502).json({
        accepted: false,
        status: "error",
        error: execErr.message,
        totalTestCases: submittedresult.testCasesTotal,
        passedTestCases: 0,
        runtime: 0,
        memory: 0,
      });
    }

    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = "accepted";
    let errorMessage = "";
    let failedCaseIndex = null;

    testresult.forEach((test, idx) => {
      const statusId = test.status_id ?? test.status?.id;
      if (statusId === 3) {
        testCasesPassed++;
        runtime += parseFloat(test.time || 0);
        memory = Math.max(memory, test.memory || 0);
      } else {
        if (failedCaseIndex === null) {
          failedCaseIndex = idx + 1;
        }
        if (statusId === 4) {
          if (status === "accepted") status = "wrong";
          if (!errorMessage) {
            errorMessage = `Wrong Answer on test case ${idx + 1}`;
          }
        } else {
          status = "error";
          if (!errorMessage) {
            errorMessage = extractErrorDetail(test);
          }
        }
      }
    });

    runtime = Number(runtime.toFixed(3));

    submittedresult.status = status;
    submittedresult.testCasesPassed = testCasesPassed;
    submittedresult.errorMessage = errorMessage;
    submittedresult.runtime = runtime;
    submittedresult.memory = memory;
    await submittedresult.save();

    if (
      status === "accepted" &&
      !req.result.problemSolved.some((id) => id.toString() === problemId.toString())
    ) {
      req.result.problemSolved.push(problemId);
      await req.result.save();
    }

    const accepted = status === "accepted";
    res.status(200).json({
      accepted,
      status,
      error: accepted ? null : errorMessage || "Wrong Answer",
      failedCaseIndex,
      totalTestCases: submittedresult.testCasesTotal,
      passedTestCases: testCasesPassed,
      runtime,
      memory,
    });
  } catch (err) {
    console.error("Submit code error:", err);
    res.status(500).json({ message: "Internal Server Error: " + err.message });
  }
};

const runcode = async (req, res) => {
  try {
    const problemId = req.params.id;
    let { code, language } = req.body;

    if (!problemId || !code || !language) {
      return res.status(400).json({ message: "Code, language, and problem ID are required" });
    }

    language = normalizeLanguage(language);
    const languageId = getLanguageById(language);
    if (!languageId) {
      return res.status(400).json({ message: `Unsupported language: ${language}` });
    }

    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    const visibleCases = problem.visiableTestCase || [];
    if (visibleCases.length === 0) {
      return res.status(400).json({ message: "No visible test cases configured for this problem" });
    }

    const submissions = visibleCases.map((testcase) => ({
      source_code: code,
      language_id: languageId,
      stdin: testcase.input,
      expected_output: testcase.output,
    }));

    let testresult;
    try {
      const submitResult = await submitBatch(submissions);
      const resultTokens = submitResult.map((value) => value.token);
      testresult = await submitToken(resultTokens);
    } catch (execErr) {
      return res.status(502).json({
        success: false,
        error: execErr.message,
        testCases: [],
        runtime: 0,
        memory: 0,
      });
    }

    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let success = true;
    let errorMessage = null;

    const formattedCases = testresult.map((test) => {
      const statusId = test.status_id ?? test.status?.id;
      if (statusId === 3) {
        testCasesPassed++;
        runtime += parseFloat(test.time || 0);
        memory = Math.max(memory, test.memory || 0);
      } else {
        success = false;
        if (!errorMessage) {
          errorMessage = extractErrorDetail(test);
        }
      }
      return {
        stdin: test.stdin,
        expected_output: test.expected_output,
        stdout: test.stdout,
        stderr: test.stderr,
        compile_output: test.compile_output,
        status_id: statusId,
        statusDescription: test.status?.description || "",
        time: test.time,
        memory: test.memory,
      };
    });

    runtime = Number(runtime.toFixed(3));

    res.status(200).json({
      success,
      error: errorMessage,
      passedTestCases: testCasesPassed,
      totalTestCases: formattedCases.length,
      testCases: formattedCases,
      runtime,
      memory,
    });
  } catch (err) {
    console.error("Run code error:", err);
    res.status(500).json({
      success: false,
      error: "Internal Server Error: " + err.message,
      testCases: [],
    });
  }
};

module.exports = { submitcode, runcode };
