export const TOPICS = [
  {
    name: "Array",
    slug: "array",
    shortDesc: "Prefix sums, Kadane's algorithm, intervals, and in-place transformations.",
    accent: "from-sky-500/20 to-cyan-500/10 border-sky-500/30 text-sky-400",
    pill: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    keyPatterns: ["Prefix / Suffix Products", "Kadane's Max Subarray", "Interval Merging", "Cyclic Reversal"],
  },
  {
    name: "String",
    slug: "string",
    shortDesc: "Palindromes, anagrams, compression, and center expansion techniques.",
    accent: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400",
    pill: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    keyPatterns: ["Frequency Counting", "Expand Around Center", "Lexicographical Grouping", "Run-Length Encoding"],
  },
  {
    name: "Hash Table",
    slug: "hash-table",
    shortDesc: "O(1) lookups, frequency maps, prefix-sum hashing, and sequence grouping.",
    accent: "from-violet-500/20 to-purple-500/10 border-violet-500/30 text-violet-400",
    pill: "bg-violet-500/15 text-violet-300 border-violet-500/30",
    keyPatterns: ["Prefix Sum + Map", "Set Membership", "Bucket Frequency", "Voting / Counting"],
  },
  {
    name: "Two Pointers",
    slug: "two-pointers",
    shortDesc: "Converging bounds, fast-slow indices, and sorted-array pair search.",
    accent: "from-indigo-500/20 to-blue-500/10 border-indigo-500/30 text-indigo-400",
    pill: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    keyPatterns: ["Opposite Ends", "Read/Write Slow-Fast", "3Sum Deduplication", "Water Trapping"],
  },
  {
    name: "Sliding Window",
    slug: "sliding-window",
    shortDesc: "Fixed and variable-size contiguous subarray/substring optimization.",
    accent: "from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400",
    pill: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    keyPatterns: ["Fixed Window Sum", "Expand & Shrink", "Char Last-Seen Map", "Monotonic Deque Window"],
  },
  {
    name: "Binary Search",
    slug: "binary-search",
    shortDesc: "Lower/upper bounds, rotated arrays, and binary search on answer space.",
    accent: "from-cyan-500/20 to-sky-500/10 border-cyan-500/30 text-cyan-400",
    pill: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    keyPatterns: ["Classic Halving", "First / Last Occurrence", "Rotated Array Pivot", "Search on Answer"],
  },
  {
    name: "Linked List",
    slug: "linked-list",
    shortDesc: "Dummy nodes, pointer reversal, midpoint fast-slow, and list weaving.",
    accent: "from-pink-500/20 to-rose-500/10 border-pink-500/30 text-pink-400",
    pill: "bg-pink-500/15 text-pink-300 border-pink-500/30",
    keyPatterns: ["Dummy Head Node", "In-Place Reversal", "Slow / Fast Midpoint", "Two-Pointer Gap"],
  },
  {
    name: "Stack",
    slug: "stack",
    shortDesc: "LIFO evaluation, bracket matching, and monotonic next-greater stacks.",
    accent: "from-orange-500/20 to-red-500/10 border-orange-500/30 text-orange-400",
    pill: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    keyPatterns: ["Delimiter Matching", "Expression Parsing", "Monotonic Decreasing", "Histogram Boundaries"],
  },
  {
    name: "Queue",
    slug: "queue",
    shortDesc: "FIFO streams, circular buffers, simulation, and deque DP optimization.",
    accent: "from-teal-500/20 to-emerald-500/10 border-teal-500/30 text-teal-400",
    pill: "bg-teal-500/15 text-teal-300 border-teal-500/30",
    keyPatterns: ["Window Expiration", "Circular Ring Buffer", "Stream Deduplication", "Monotonic Deque DP"],
  },
  {
    name: "Trees",
    slug: "trees",
    shortDesc: "DFS recursion, BFS level-order traversal, BST invariants, and LCA.",
    accent: "from-lime-500/20 to-green-500/10 border-lime-500/30 text-lime-400",
    pill: "bg-lime-500/15 text-lime-300 border-lime-500/30",
    keyPatterns: ["Pre/In/Post-Order DFS", "Level-Order BFS", "Range Validation", "BST Ancestor Split"],
  },
  {
    name: "Heaps",
    slug: "heaps",
    shortDesc: "Priority queues for Top-K, k-way merging, and two-heap running medians.",
    accent: "from-fuchsia-500/20 to-pink-500/10 border-fuchsia-500/30 text-fuchsia-400",
    pill: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30",
    keyPatterns: ["Min-Heap Size K", "Max-Heap Simulation", "K-Way Frontier Merge", "Two-Heap Balance"],
  },
  {
    name: "Recursion & Backtracking",
    slug: "recursion-backtracking",
    shortDesc: "Subsets, permutations, combination search, and constraint pruning.",
    accent: "from-rose-500/20 to-amber-500/10 border-rose-500/30 text-rose-400",
    pill: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    keyPatterns: ["Choose / Explore / Undo", "Subset Tree", "Used Array Permutations", "Diagonal Bitsets"],
  },
  {
    name: "Graph",
    slug: "graph",
    shortDesc: "Grid flood-fill, multi-source BFS, topological sort, and Dijkstra.",
    accent: "from-blue-500/20 to-indigo-500/10 border-blue-500/30 text-blue-400",
    pill: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    keyPatterns: ["Grid DFS / BFS", "Kahn's Topological Sort", "Multi-Source BFS", "Dijkstra + Min-Heap"],
  },
  {
    name: "Dynamic Programming",
    slug: "dynamic-programming",
    shortDesc: "Optimal substructure, 1D/2D tabulation, knapsack, LIS, and edit distance.",
    accent: "from-purple-500/20 to-indigo-500/10 border-purple-500/30 text-purple-400",
    pill: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    keyPatterns: ["1D Space Compression", "Unbounded Knapsack", "Patience Sorting LIS", "2D String Alignment"],
  },
  {
    name: "Greedy",
    slug: "greedy",
    shortDesc: "Activity selection, reachability jumps, circular tours, and two-pass sweeps.",
    accent: "from-yellow-500/20 to-amber-500/10 border-yellow-500/30 text-yellow-400",
    pill: "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
    keyPatterns: ["Sort by End Time", "Max Reach Tracking", "Surplus Tank Reset", "Left + Right Pass"],
  },
  {
    name: "Bit Manipulation",
    slug: "bit-manipulation",
    shortDesc: "XOR cancellation, Kernighan bit counting, powers of 2, and bit arithmetic.",
    accent: "from-slate-400/20 to-zinc-500/10 border-slate-400/30 text-slate-300",
    pill: "bg-slate-500/20 text-slate-300 border-slate-500/30",
    keyPatterns: ["XOR Cancellation", "n & (n - 1) Trick", "DP Bit Count", "Carry Bit Adder"],
  },
  {
    name: "Math",
    slug: "math",
    shortDesc: "Digit reversal, Sieve of Eratosthenes, modular exponentiation, and GCD.",
    accent: "from-teal-500/20 to-cyan-500/10 border-teal-500/30 text-teal-300",
    pill: "bg-teal-500/15 text-teal-300 border-teal-500/30",
    keyPatterns: ["Half Digit Reversal", "Overflow Guards", "Prime Sieve", "Binary Exponentiation"],
  },
  {
    name: "Trie",
    slug: "trie",
    shortDesc: "26-way prefix trees, autocomplete suggestions, and bitwise XOR tries.",
    accent: "from-indigo-500/20 to-purple-500/10 border-indigo-500/30 text-indigo-300",
    pill: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    keyPatterns: ["Prefix Node Counts", "Shortest Root Match", "Sorted Autocomplete", "Bitwise 31-Bit Trie"],
  },
];

export const TOPIC_NAMES = TOPICS.map((t) => t.name);

export function getTopicBySlug(slug) {
  return TOPICS.find((t) => t.slug === slug) || null;
}

export function getTopicByName(name) {
  return TOPICS.find((t) => t.name.toLowerCase() === String(name || "").toLowerCase()) || null;
}

export function getDifficultyBadge(difficulty) {
  switch (String(difficulty || "").toLowerCase()) {
    case "easy":
      return "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30";
    case "medium":
      return "bg-amber-500/15 text-amber-400 border border-amber-500/30";
    case "hard":
      return "bg-rose-500/15 text-rose-400 border border-rose-500/30";
    default:
      return "bg-slate-500/15 text-slate-300 border border-slate-500/30";
  }
}

export function formatDifficultyLabel(difficulty) {
  const d = String(difficulty || "").toLowerCase();
  if (!d) return "Unknown";
  return d.charAt(0).toUpperCase() + d.slice(1);
}
