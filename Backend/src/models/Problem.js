const mongoose = require("mongoose");
const { Schema } = mongoose;

const TOPICS = [
  "Array",
  "String",
  "Hash Table",
  "Two Pointers",
  "Sliding Window",
  "Binary Search",
  "Linked List",
  "Stack",
  "Queue",
  "Trees",
  "Heaps",
  "Recursion & Backtracking",
  "Graph",
  "Dynamic Programming",
  "Greedy",
  "Bit Manipulation",
  "Math",
  "Trie",
];

const TOPIC_ALIASES = {
  array: "Array",
  arrays: "Array",
  string: "String",
  strings: "String",
  "hash table": "Hash Table",
  hashtable: "Hash Table",
  hashing: "Hash Table",
  "two pointers": "Two Pointers",
  twopointers: "Two Pointers",
  "sliding window": "Sliding Window",
  slidingwindow: "Sliding Window",
  "binary search": "Binary Search",
  binarysearch: "Binary Search",
  linkedlist: "Linked List",
  "linked list": "Linked List",
  stack: "Stack",
  queue: "Queue",
  tree: "Trees",
  trees: "Trees",
  bst: "Trees",
  heap: "Heaps",
  heaps: "Heaps",
  "priority queue": "Heaps",
  recursion: "Recursion & Backtracking",
  backtracking: "Recursion & Backtracking",
  "recursion & backtracking": "Recursion & Backtracking",
  graph: "Graph",
  graphs: "Graph",
  dp: "Dynamic Programming",
  "dynamic programming": "Dynamic Programming",
  greedy: "Greedy",
  "bit manipulation": "Bit Manipulation",
  bitmanipulation: "Bit Manipulation",
  math: "Math",
  trie: "Trie",
};

function normalizeTopic(tag) {
  if (!tag || typeof tag !== "string") return tag;
  const trimmed = tag.trim();
  if (TOPICS.includes(trimmed)) return trimmed;
  return TOPIC_ALIASES[trimmed.toLowerCase()] || trimmed;
}

const problemschema = new Schema(
  {
    problemNumber: {
      type: Number,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
      lowercase: true,
      index: true,
    },
    tags: {
      type: String,
      enum: TOPICS,
      required: true,
      index: true,
    },
    subTags: {
      type: [String],
      default: [],
    },
    constraints: {
      type: [String],
      default: [],
    },
    hints: {
      type: [String],
      default: [],
    },
    editorial: {
      type: String,
      default: "",
    },
    timeComplexity: {
      type: String,
      default: "",
    },
    spaceComplexity: {
      type: String,
      default: "",
    },
    visiableTestCase: [
      {
        input: {
          type: String,
          required: true,
        },
        output: {
          type: String,
          required: true,
        },
        explanation: {
          type: String,
          default: "",
        },
      },
    ],
    hiddenTestCase: [
      {
        input: {
          type: String,
          required: true,
        },
        output: {
          type: String,
          required: true,
        },
      },
    ],
    startcode: [
      {
        language: {
          type: String,
          required: true,
        },
        initialcode: {
          type: String,
          required: true,
        },
      },
    ],
    referenceSolution: [
      {
        language: {
          type: String,
          required: true,
        },
        completeCode: {
          type: String,
          required: true,
        },
      },
    ],
    problemcreator: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
  },
  { timestamps: true }
);

problemschema.pre("validate", function (next) {
  if (this.tags) {
    this.tags = normalizeTopic(this.tags);
  }
  if (this.difficulty) {
    this.difficulty = this.difficulty.toLowerCase();
  }
  next();
});

const Problem = mongoose.model("problem", problemschema);
Problem.TOPICS = TOPICS;
Problem.normalizeTopic = normalizeTopic;

module.exports = Problem;
