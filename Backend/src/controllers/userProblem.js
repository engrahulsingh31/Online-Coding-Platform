const {
  getLanguageById,
  submitBatch,
  submitToken,
} = require("../utils/problemUtility");
const Problem = require("../models/Problem");
const User = require("../models/user");
const Submission = require("../models/submission");
const SolutionVideo = require("../models/solutionVideo");

const TOPIC_META = {
  Array: {
    description: "Prefix sums, Kadane's algorithm, matrix traversal, intervals, and sorting patterns.",
    order: 1,
  },
  String: {
    description: "Palindromes, anagrams, pattern matching, parsing, and character frequency maps.",
    order: 2,
  },
  "Hash Table": {
    description: "O(1) lookups, frequency counting, grouping, and prefix-hash techniques.",
    order: 3,
  },
  "Two Pointers": {
    description: "Converging and fast-slow pointers on sorted arrays, strings, and partitioning.",
    order: 4,
  },
  "Sliding Window": {
    description: "Fixed and variable-size contiguous subarray/substring optimization.",
    order: 5,
  },
  "Binary Search": {
    description: "Sorted search spaces, rotated arrays, lower/upper bounds, and binary search on answer.",
    order: 6,
  },
  "Linked List": {
    description: "Pointer reversal, cycle detection, merging, and in-place list manipulation.",
    order: 7,
  },
  Stack: {
    description: "Monotonic stacks, expression evaluation, parenthesis matching, and next-greater patterns.",
    order: 8,
  },
  Queue: {
    description: "FIFO scheduling, circular buffers, sliding window maximums with deques, and level processing.",
    order: 9,
  },
  Trees: {
    description: "DFS/BFS traversals, BST properties, LCA, path sums, and tree serialization.",
    order: 10,
  },
  Heaps: {
    description: "Priority queues, top-K elements, k-way merge, and two-heap median tracking.",
    order: 11,
  },
  "Recursion & Backtracking": {
    description: "Subsets, permutations, combinations, constraint search, and state-space pruning.",
    order: 12,
  },
  Graph: {
    description: "BFS, DFS, topological sort, Union-Find, shortest paths, and MST algorithms.",
    order: 13,
  },
  "Dynamic Programming": {
    description: "Memoization, tabulation, 1D/2D DP, knapsack, LIS, LCS, and state transitions.",
    order: 14,
  },
  Greedy: {
    description: "Interval scheduling, jump games, local-to-global optimal choices, and sorting heuristics.",
    order: 15,
  },
  "Bit Manipulation": {
    description: "XOR tricks, bitmasks, power-of-two checks, and subset enumeration.",
    order: 16,
  },
  Math: {
    description: "Modular arithmetic, primes, GCD/LCM, combinatorics, and number theory.",
    order: 17,
  },
  Trie: {
    description: "Prefix trees for fast dictionary lookup, autocomplete, and bitwise XOR tries.",
    order: 18,
  },
};

function normalizeProblemPayload(body) {
  const visiableTestCase = body.visiableTestCase || body.visibleTestCases || [];
  const hiddenTestCase = body.hiddenTestCase || body.hiddenTestCases || [];
  const rawStartCode = body.startcode || body.startCode || [];
  const startcode = rawStartCode.map((item) => ({
    language: item.language,
    initialcode: item.initialcode ?? item.initialCode ?? "",
  }));

  const referenceSolution = (body.referenceSolution || []).map((item) => ({
    language: item.language,
    completeCode: item.completeCode ?? "",
  }));

  return {
    ...(body.problemNumber !== undefined ? { problemNumber: Number(body.problemNumber) } : {}),
    title: body.title?.trim(),
    description: body.description ?? body.discription,
    difficulty: body.difficulty?.toLowerCase(),
    tags: Problem.normalizeTopic(body.tags),
    subTags: Array.isArray(body.subTags) ? body.subTags : [],
    constraints: Array.isArray(body.constraints) ? body.constraints : [],
    hints: Array.isArray(body.hints) ? body.hints : [],
    editorial: body.editorial || "",
    timeComplexity: body.timeComplexity || "",
    spaceComplexity: body.spaceComplexity || "",
    visiableTestCase,
    hiddenTestCase,
    startcode,
    referenceSolution,
  };
}

async function validateReferenceSolutions(referenceSolution, visiableTestCase) {
  if (!Array.isArray(referenceSolution) || referenceSolution.length === 0) {
    throw new Error("At least one reference solution is required");
  }
  if (!Array.isArray(visiableTestCase) || visiableTestCase.length === 0) {
    throw new Error("At least one visible test case is required");
  }

  for (const { language, completeCode } of referenceSolution) {
    const languageId = getLanguageById(language);
    if (!languageId) {
      throw new Error(`Unsupported language: ${language}`);
    }

    const submissions = visiableTestCase.map((testcase) => ({
      source_code: completeCode,
      language_id: languageId,
      stdin: testcase.input,
      expected_output: testcase.output,
    }));

    const submitResult = await submitBatch(submissions);
    const resultTokens = submitResult.map((value) => value.token);
    const testResults = await submitToken(resultTokens);

    for (const test of testResults) {
      const statusId = test.status_id ?? test.status?.id;
      if (statusId !== 3) {
        const reason =
          test.compile_output || test.stderr || test.status?.description || "Test case failed";
        throw new Error(`Reference solution (${language}) failed validation: ${reason}`);
      }
    }
  }
}

const createProblem = async (req, res) => {
  try {
    const normalized = normalizeProblemPayload(req.body);
    await validateReferenceSolutions(normalized.referenceSolution, normalized.visiableTestCase);

    if (!normalized.problemNumber) {
      const lastProblem = await Problem.findOne({})
        .sort({ problemNumber: -1 })
        .select("problemNumber")
        .lean();
      normalized.problemNumber = (lastProblem?.problemNumber || 0) + 1;
    }

    const created = await Problem.create({
      ...normalized,
      problemcreator: req.result._id,
    });

    res.status(201).json({
      message: "Problem saved successfully",
      problem: created,
    });
  } catch (err) {
    console.error("Create problem error:", err.message);
    res.status(400).json({ message: err.message || "Failed to create problem" });
  }
};

const updateProblem = async (req, res) => {
  const { id } = req.params;
  try {
    if (!id) {
      return res.status(400).json({ message: "Missing problem ID" });
    }

    const existing = await Problem.findById(id);
    if (!existing) {
      return res.status(404).json({ message: "Problem not found" });
    }

    const normalized = normalizeProblemPayload(req.body);
    await validateReferenceSolutions(normalized.referenceSolution, normalized.visiableTestCase);

    const updated = await Problem.findByIdAndUpdate(
      id,
      normalized,
      { runValidators: true, new: true }
    );

    res.status(200).json({
      message: "Problem updated successfully",
      problem: updated,
    });
  } catch (err) {
    console.error("Update problem error:", err.message);
    res.status(400).json({ message: err.message || "Failed to update problem" });
  }
};

const deleteProblem = async (req, res) => {
  const { id } = req.params;
  try {
    if (!id) {
      return res.status(400).json({ message: "Problem ID is missing" });
    }

    const deletedProblem = await Problem.findByIdAndDelete(id);
    if (!deletedProblem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    await Promise.all([
      SolutionVideo.deleteMany({ problemId: id }),
      Submission.deleteMany({ problemId: id }),
    ]);

    res.status(200).json({ message: "Successfully deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error: " + err.message });
  }
};

const getProblembyid = async (req, res) => {
  const { id } = req.params;
  try {
    if (!id) {
      return res.status(400).json({ message: "Problem ID is missing" });
    }

    const problem = await Problem.findById(id)
      .select(
        "_id problemNumber title description difficulty tags subTags constraints hints editorial timeComplexity spaceComplexity visiableTestCase startcode referenceSolution"
      )
      .lean();

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    const video = await SolutionVideo.findOne({ problemId: id }).lean();
    if (video) {
      problem.hasVideo = true;
      // Only authenticated users can access solution video streams
      if (req.result) {
        problem.secureUrl = video.secureUrl;
        problem.thumbnailUrl = video.thumbnailUrl;
        problem.duration = video.duration;
      }
    } else {
      problem.hasVideo = false;
    }

    res.status(200).json(problem);
  } catch (err) {
    res.status(500).json({ message: "Error: " + err.message });
  }
};

const getAdminProblemById = async (req, res) => {
  const { id } = req.params;
  try {
    const problem = await Problem.findById(id).lean();
    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }
    res.status(200).json(problem);
  } catch (err) {
    res.status(500).json({ message: "Error: " + err.message });
  }
};

const getAllproblem = async (req, res) => {
  try {
    const [problems, videos] = await Promise.all([
      Problem.find({})
        .select("_id problemNumber title difficulty tags subTags timeComplexity spaceComplexity")
        .sort({ problemNumber: 1, createdAt: 1 })
        .lean(),
      SolutionVideo.find({}).select("problemId").lean(),
    ]);

    const videoSet = new Set(videos.map((v) => v.problemId.toString()));
    const enriched = problems.map((p) => ({
      ...p,
      hasVideo: videoSet.has(p._id.toString()),
    }));

    res.status(200).json(enriched);
  } catch (err) {
    res.status(500).json({ message: "Error fetching problems: " + err.message });
  }
};

const getTopicSummary = async (req, res) => {
  try {
    const problems = await Problem.find({})
      .select("_id difficulty tags")
      .lean();

    const solvedSet = new Set(
      (req.result?.problemSolved || []).map((id) => id.toString())
    );

    const summaryMap = {};
    for (const topic of Problem.TOPICS) {
      summaryMap[topic] = {
        topic,
        description: TOPIC_META[topic]?.description || "",
        order: TOPIC_META[topic]?.order || 99,
        total: 0,
        solved: 0,
        easy: 0,
        medium: 0,
        hard: 0,
      };
    }

    for (const p of problems) {
      const topic = Problem.normalizeTopic(p.tags);
      if (!summaryMap[topic]) {
        summaryMap[topic] = {
          topic,
          description: "",
          order: 99,
          total: 0,
          solved: 0,
          easy: 0,
          medium: 0,
          hard: 0,
        };
      }
      summaryMap[topic].total += 1;
      if (p.difficulty && summaryMap[topic][p.difficulty] !== undefined) {
        summaryMap[topic][p.difficulty] += 1;
      }
      if (solvedSet.has(p._id.toString())) {
        summaryMap[topic].solved += 1;
      }
    }

    const topics = Object.values(summaryMap).sort((a, b) => a.order - b.order);
    res.status(200).json(topics);
  } catch (err) {
    res.status(500).json({ message: "Error fetching topics: " + err.message });
  }
};

const problemSolvedbyuser = async (req, res) => {
  try {
    const userId = req.result._id;
    const user = await User.findById(userId)
      .populate({
        path: "problemSolved",
        select: "_id problemNumber title difficulty tags",
      })
      .lean();
    res.status(200).json(user?.problemSolved || []);
  } catch (err) {
    res.status(500).json({ message: "Server Error: " + err.message });
  }
};

const submittedProblem = async (req, res) => {
  try {
    const userId = req.result._id;
    const problemId = req.params.pid;
    const ans = await Submission.find({ userId, problemId })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json(ans);
  } catch (err) {
    console.error("Error fetching submissions:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createProblem,
  updateProblem,
  deleteProblem,
  getProblembyid,
  getAdminProblemById,
  getAllproblem,
  getTopicSummary,
  problemSolvedbyuser,
  submittedProblem,
};
