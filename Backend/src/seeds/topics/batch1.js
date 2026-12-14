const { buildProblem } = require("../problemBuilder");

const batch1 = [
  // ======================== 1. ARRAY (1-6) ========================
  buildProblem({
    problemNumber: 1,
    title: "Two Sum",
    difficulty: "easy",
    tags: "Array",
    subTags: ["Hash Table"],
    description:
      "Given an array of integers nums and an integer target, return the 0-based indices of the two numbers such that they add up to target.\n\nInput Format:\nFirst line: integer n (size of array)\nSecond line: n space-separated integers\nThird line: integer target\n\nOutput Format:\nTwo space-separated indices i j (i < j).",
    constraints: ["2 <= n <= 10^4", "-10^9 <= nums[i] <= 10^9", "Exactly one valid answer exists."],
    hints: ["Can you avoid O(n^2) nested loops by remembering previously seen numbers?", "Store each value's index in a hash map as you iterate."],
    editorial: "Iterate through nums while maintaining a hash map from value to index. For each element x, check if (target - x) already exists in the map. If found, return the stored index and the current index.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "4\n2 7 11 15\n9", output: "0 1", explanation: "nums[0] + nums[1] = 2 + 7 = 9." },
      { input: "3\n3 2 4\n6", output: "1 2", explanation: "nums[1] + nums[2] = 2 + 4 = 6." },
    ],
    hidden: [
      { input: "2\n3 3\n6", output: "0 1" },
      { input: "5\n-1 -2 -3 -4 -5\n-8", output: "2 4" },
      { input: "4\n0 4 3 0\n0", output: "0 3" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // Write your code here
    return {};
}

int main() {
    int n, target;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cin >> target;
    auto ans = twoSum(nums, target);
    cout << ans[0] << " " << ans[1] << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}

int main() {
    int n, target;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cin >> target;
    auto ans = twoSum(nums, target);
    cout << ans[0] << " " << ans[1] << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] twoSum(int[] nums, int target) {
        // Write your code here
        return new int[]{0, 0};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        int[] ans = twoSum(nums, target);
        System.out.println(ans[0] + " " + ans[1]);
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};
            seen.put(nums[i], i);
        }
        return new int[]{0, 0};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        int[] ans = twoSum(nums, target);
        System.out.println(ans[0] + " " + ans[1]);
    }
}`,
    jsStart: `const fs = require("fs");

function twoSum(nums, target) {
  // Write your code here
  return [0, 0];
}

const tokens = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = tokens[0];
const nums = tokens.slice(1, 1 + n);
const target = tokens[1 + n];
console.log(twoSum(nums, target).join(" "));`,
    jsSol: `const fs = require("fs");

function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [0, 0];
}

const tokens = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = tokens[0];
const nums = tokens.slice(1, 1 + n);
const target = tokens[1 + n];
console.log(twoSum(nums, target).join(" "));`,
  }),

  buildProblem({
    problemNumber: 2,
    title: "Maximum Subarray",
    difficulty: "medium",
    tags: "Array",
    subTags: ["Dynamic Programming", "Kadane"],
    description:
      "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\nSingle integer representing the maximum subarray sum.",
    constraints: ["1 <= n <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: ["If the running sum becomes negative, starting fresh at the current element is better.", "Use Kadane's algorithm tracking currentSum and bestSum."],
    editorial: "Kadane's Algorithm: Maintain curr = max(nums[i], curr + nums[i]) and best = max(best, curr) as you scan left to right.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "9\n-2 1 -3 4 -1 2 1 -5 4", output: "6", explanation: "Subarray [4, -1, 2, 1] has the largest sum 6." },
      { input: "1\n1", output: "1", explanation: "Single element subarray [1] has sum 1." },
    ],
    hidden: [
      { input: "5\n5 4 -1 7 8", output: "23" },
      { input: "4\n-5 -2 -9 -1", output: "-1" },
      { input: "3\n-2 1 -2", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long maxSubArray(vector<long long>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<long long> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << maxSubArray(nums) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long maxSubArray(vector<long long>& nums) {
    long long curr = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}

int main() {
    int n; cin >> n;
    vector<long long> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << maxSubArray(nums) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long maxSubArray(long[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextLong();
        System.out.println(maxSubArray(nums));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long maxSubArray(long[] nums) {
        long curr = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            curr = Math.max(nums[i], curr + nums[i]);
            best = Math.max(best, curr);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextLong();
        System.out.println(maxSubArray(nums));
    }
}`,
    jsStart: `const fs = require("fs");

function maxSubArray(nums) {
  // Write your code here
  return 0;
}

const tokens = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = tokens[0];
console.log(maxSubArray(tokens.slice(1, 1 + n)));`,
    jsSol: `const fs = require("fs");

function maxSubArray(nums) {
  let curr = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}

const tokens = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = tokens[0];
console.log(maxSubArray(tokens.slice(1, 1 + n)));`,
  }),

  buildProblem({
    problemNumber: 3,
    title: "Best Time to Buy and Sell Stock",
    difficulty: "easy",
    tags: "Array",
    subTags: ["Greedy"],
    description:
      "You are given an array prices where prices[i] is the price of a stock on day i. Maximize your profit by choosing a single day to buy and a future day to sell. Return the maximum profit (0 if no profit is possible).\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\nSingle integer representing maximum profit.",
    constraints: ["1 <= n <= 10^5", "0 <= prices[i] <= 10^4"],
    hints: ["Track the minimum price seen so far as you scan left to right.", "At each day, profit if sold today is prices[i] - minSoFar."],
    editorial: "Maintain minPrice initialized to infinity and maxProfit initialized to 0. For each price, update minPrice = min(minPrice, price) and maxProfit = max(maxProfit, price - minPrice).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "6\n7 1 5 3 6 4", output: "5", explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 5." },
      { input: "5\n7 6 4 3 1", output: "0", explanation: "Prices only decrease, so max profit is 0." },
    ],
    hidden: [
      { input: "1\n10", output: "0" },
      { input: "4\n2 4 1 7", output: "6" },
      { input: "5\n3 3 3 3 3", output: "0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int maxProfit(vector<int>& prices) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    cout << maxProfit(p) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int maxProfit(vector<int>& prices) {
    int mn = INT_MAX, ans = 0;
    for (int x : prices) {
        mn = min(mn, x);
        ans = max(ans, x - mn);
    }
    return ans;
}

int main() {
    int n; cin >> n;
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    cout << maxProfit(p) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int maxProfit(int[] prices) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = sc.nextInt();
        System.out.println(maxProfit(p));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int maxProfit(int[] prices) {
        int mn = Integer.MAX_VALUE, ans = 0;
        for (int x : prices) {
            mn = Math.min(mn, x);
            ans = Math.max(ans, x - mn);
        }
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = sc.nextInt();
        System.out.println(maxProfit(p));
    }
}`,
    jsStart: `const fs = require("fs");

function maxProfit(prices) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxProfit(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function maxProfit(prices) {
  let mn = Infinity, ans = 0;
  for (const x of prices) {
    if (x < mn) mn = x;
    if (x - mn > ans) ans = x - mn;
  }
  return ans;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxProfit(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 4,
    title: "Product of Array Except Self",
    difficulty: "medium",
    tags: "Array",
    subTags: ["Prefix Sum"],
    description:
      "Given an integer array nums, return an array answer such that answer[i] equals the product of all elements of nums except nums[i], without using division.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\nn space-separated integers.",
    constraints: ["2 <= n <= 10^5", "-30 <= nums[i] <= 30"],
    hints: ["Compute prefix products from the left and suffix products from the right.", "Store prefix products in the output array first, then multiply by a running suffix product."],
    editorial: "First pass stores the product of all elements to the left of index i in res[i]. Second pass multiplies res[i] by the running product of elements to the right of index i.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) extra",
    visible: [
      { input: "4\n1 2 3 4", output: "24 12 8 6", explanation: "Products excluding each index are 24, 12, 8, 6." },
      { input: "5\n-1 1 0 -3 3", output: "0 0 9 0 0", explanation: "Only index 2 (value 0) has non-zero product (-1*1*-3*3 = 9)." },
    ],
    hidden: [
      { input: "2\n0 0", output: "0 0" },
      { input: "3\n2 3 4", output: "12 8 6" },
      { input: "4\n-2 -2 -2 -2", output: "-8 -8 -8 -8" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<long long> productExceptSelf(vector<long long>& nums) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<long long> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    auto res = productExceptSelf(nums);
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<long long> productExceptSelf(vector<long long>& nums) {
    int n = nums.size();
    vector<long long> res(n, 1);
    long long pref = 1;
    for (int i = 0; i < n; i++) {
        res[i] = pref;
        pref *= nums[i];
    }
    long long suff = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suff;
        suff *= nums[i];
    }
    return res;
}

int main() {
    int n; cin >> n;
    vector<long long> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    auto res = productExceptSelf(nums);
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long[] productExceptSelf(long[] nums) {
        // Write your code here
        return new long[nums.length];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextLong();
        long[] res = productExceptSelf(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(" ");
            sb.append(res[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long[] productExceptSelf(long[] nums) {
        int n = nums.length;
        long[] res = new long[n];
        long pref = 1;
        for (int i = 0; i < n; i++) {
            res[i] = pref;
            pref *= nums[i];
        }
        long suff = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suff;
            suff *= nums[i];
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextLong();
        long[] res = productExceptSelf(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(" ");
            sb.append(res[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function productExceptSelf(nums) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(productExceptSelf(t.slice(1, 1 + t[0])).join(" "));`,
    jsSol: `const fs = require("fs");

function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  let pref = 1;
  for (let i = 0; i < n; i++) {
    res[i] = pref;
    pref *= nums[i];
  }
  let suff = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= suff;
    suff *= nums[i];
  }
  return res.map((x) => (Object.is(x, -0) ? 0 : x));
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(productExceptSelf(t.slice(1, 1 + t[0])).join(" "));`,
  }),

  buildProblem({
    problemNumber: 5,
    title: "Merge Intervals",
    difficulty: "medium",
    tags: "Array",
    subTags: ["Sorting", "Intervals"],
    description:
      "Given n intervals [start, end], merge all overlapping intervals and output the merged intervals sorted by start time.\n\nInput Format:\nFirst line: integer n\nNext n lines: two integers start end\n\nOutput Format:\nEach merged interval on a new line as: start end",
    constraints: ["1 <= n <= 10^4", "0 <= start <= end <= 10^6"],
    hints: ["Sort the intervals by their start value.", "If the current interval starts at or before the previous merged interval's end, extend the end."],
    editorial: "Sort intervals ascending by start. Maintain a merged list; for each interval, if merged is empty or merged.back().end < interval.start, push it; else set merged.back().end = max(merged.back().end, interval.end).",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "4\n1 3\n2 6\n8 10\n15 18", output: "1 6\n8 10\n15 18", explanation: "[1,3] and [2,6] overlap and merge into [1,6]." },
      { input: "2\n1 4\n4 5", output: "1 5", explanation: "Touching intervals [1,4] and [4,5] merge into [1,5]." },
    ],
    hidden: [
      { input: "2\n1 4\n0 4", output: "0 4" },
      { input: "3\n6 8\n1 9\n2 4", output: "1 9" },
      { input: "1\n5 5", output: "5 5" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<pair<int,int>> mergeIntervals(vector<pair<int,int>>& iv) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<pair<int,int>> iv(n);
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    auto res = mergeIntervals(iv);
    for (auto &p : res) cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<pair<int,int>> mergeIntervals(vector<pair<int,int>>& iv) {
    sort(iv.begin(), iv.end());
    vector<pair<int,int>> res;
    for (auto &p : iv) {
        if (res.empty() || res.back().second < p.first) res.push_back(p);
        else res.back().second = max(res.back().second, p.second);
    }
    return res;
}

int main() {
    int n; cin >> n;
    vector<pair<int,int>> iv(n);
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    auto res = mergeIntervals(iv);
    for (auto &p : res) cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[][] mergeIntervals(int[][] iv) {
        // Write your code here
        return iv;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] iv = new int[n][2];
        for (int i = 0; i < n; i++) { iv[i][0] = sc.nextInt(); iv[i][1] = sc.nextInt(); }
        int[][] res = mergeIntervals(iv);
        for (int[] p : res) System.out.println(p[0] + " " + p[1]);
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[][] mergeIntervals(int[][] iv) {
        Arrays.sort(iv, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> res = new ArrayList<>();
        for (int[] p : iv) {
            if (res.isEmpty() || res.get(res.size() - 1)[1] < p[0]) {
                res.add(new int[]{p[0], p[1]});
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], p[1]);
            }
        }
        return res.toArray(new int[0][]);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] iv = new int[n][2];
        for (int i = 0; i < n; i++) { iv[i][0] = sc.nextInt(); iv[i][1] = sc.nextInt(); }
        int[][] res = mergeIntervals(iv);
        for (int[] p : res) System.out.println(p[0] + " " + p[1]);
    }
}`,
    jsStart: `const fs = require("fs");

function mergeIntervals(iv) {
  // Write your code here
  return iv;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], iv = [];
for (let i = 0; i < n; i++) iv.push([t[1 + 2 * i], t[2 + 2 * i]]);
console.log(mergeIntervals(iv).map(p => p.join(" ")).join("\\n"));`,
    jsSol: `const fs = require("fs");

function mergeIntervals(iv) {
  iv.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const res = [];
  for (const [s, e] of iv) {
    if (!res.length || res[res.length - 1][1] < s) res.push([s, e]);
    else res[res.length - 1][1] = Math.max(res[res.length - 1][1], e);
  }
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], iv = [];
for (let i = 0; i < n; i++) iv.push([t[1 + 2 * i], t[2 + 2 * i]]);
console.log(mergeIntervals(iv).map(p => p.join(" ")).join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 6,
    title: "Rotate Array",
    difficulty: "medium",
    tags: "Array",
    subTags: ["Two Pointers"],
    description:
      "Given an integer array nums of length n, rotate the array to the right by k steps.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n space-separated integers\n\nOutput Format:\nn space-separated integers after rotation.",
    constraints: ["1 <= n <= 10^5", "0 <= k <= 10^9"],
    hints: ["Reduce k modulo n first.", "Reverse the entire array, reverse the first k elements, then reverse the remaining n - k elements."],
    editorial: "Reversal trick in O(1) space: k %= n; reverse(0, n-1); reverse(0, k-1); reverse(k, n-1).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "7 3\n1 2 3 4 5 6 7", output: "5 6 7 1 2 3 4", explanation: "Rotating right by 3 moves [5,6,7] to the front." },
      { input: "4 2\n-1 -100 3 99", output: "3 99 -1 -100", explanation: "Rotating right by 2 yields [3, 99, -1, -100]." },
    ],
    hidden: [
      { input: "5 0\n1 2 3 4 5", output: "1 2 3 4 5" },
      { input: "3 7\n10 20 30", output: "30 10 20" },
      { input: "1 100\n42", output: "42" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

void rotateArray(vector<int>& nums, int k) {
    // Write your code here
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    rotateArray(a, k);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

void rotateArray(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    rotateArray(a, k);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void rotateArray(int[] nums, int k) {
        // Write your code here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        rotateArray(a, k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(" ");
            sb.append(a[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static void rev(int[] a, int l, int r) {
        while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
    }
    public static void rotateArray(int[] nums, int k) {
        int n = nums.length;
        k %= n;
        rev(nums, 0, n - 1);
        rev(nums, 0, k - 1);
        rev(nums, k, n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        rotateArray(a, k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(" ");
            sb.append(a[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function rotateArray(nums, k) {
  // Write your code here
  return nums;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(rotateArray(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
    jsSol: `const fs = require("fs");

function rotateArray(nums, k) {
  const n = nums.length;
  k %= n;
  const rev = (l, r) => { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } };
  rev(0, n - 1);
  rev(0, k - 1);
  rev(k, n - 1);
  return nums;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(rotateArray(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
  }),

  // ======================== 2. STRING (7-12) ========================
  buildProblem({
    problemNumber: 7,
    title: "Valid Palindrome",
    difficulty: "easy",
    tags: "String",
    subTags: ["Two Pointers"],
    description:
      "Given a string s, determine if it is a palindrome after converting all uppercase letters into lowercase and removing all non-alphanumeric characters. Print true or false.\n\nInput Format:\nA single line containing string s.\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= s.length <= 2 * 10^5", "s consists of printable ASCII characters."],
    hints: ["Use two pointers from both ends.", "Skip any character that is not alphanumeric before comparing lowercased characters."],
    editorial: "Maintain left and right pointers, advancing past non-alphanumeric characters and comparing lowercase characters until they meet.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "A man, a plan, a canal: Panama", output: "true", explanation: "amanaplanacanalpanama is a palindrome." },
      { input: "race a car", output: "false", explanation: "raceacar is not a palindrome." },
    ],
    hidden: [
      { input: " ", output: "true" },
      { input: "0P", output: "false" },
      { input: "Madam, in Eden, I'm Adam", output: "true" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(const string& s) {
    // Write your code here
    return false;
}

int main() {
    string s;
    getline(cin, s);
    cout << (isPalindrome(s) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return false;
        l++; r--;
    }
    return true;
}

int main() {
    string s;
    getline(cin, s);
    cout << (isPalindrome(s) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean isPalindrome(String s) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(isPalindrome(s) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
            l++; r--;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(isPalindrome(s) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function isPalindrome(s) {
  // Write your code here
  return false;
}

const s = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");
console.log(isPalindrome(s) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let l = 0, r = clean.length - 1;
  while (l < r) {
    if (clean[l++] !== clean[r--]) return false;
  }
  return true;
}

const s = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");
console.log(isPalindrome(s) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 8,
    title: "Valid Anagram",
    difficulty: "easy",
    tags: "String",
    subTags: ["Hash Table", "Sorting"],
    description:
      "Given two lowercase strings s and t, return true if t is an anagram of s, and false otherwise.\n\nInput Format:\nFirst line: string s\nSecond line: string t\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= s.length, t.length <= 5 * 10^4", "s and t consist of lowercase English letters."],
    hints: ["Anagrams have identical character frequencies.", "Use a fixed-size frequency array of 26 integers."],
    editorial: "Check lengths first. Increment counts for characters in s and decrement for characters in t. Verify all 26 counts equal zero.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "anagram\nnagaram", output: "true", explanation: "Both have the exact same letter counts." },
      { input: "rat\ncar", output: "false", explanation: "Letters t and c do not match." },
    ],
    hidden: [
      { input: "a\na", output: "true" },
      { input: "ab\na", output: "false" },
      { input: "listen\nsilent", output: "true" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool isAnagram(string s, string t) {
    // Write your code here
    return false;
}

int main() {
    string s, t;
    cin >> s >> t;
    cout << (isAnagram(s, t) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int cnt[26] = {0};
    for (char c : s) cnt[c - 'a']++;
    for (char c : t) if (--cnt[c - 'a'] < 0) return false;
    return true;
}

int main() {
    string s, t;
    cin >> s >> t;
    cout << (isAnagram(s, t) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean isAnagram(String s, String t) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next(), t = sc.next();
        System.out.println(isAnagram(s, t) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] cnt = new int[26];
        for (char c : s.toCharArray()) cnt[c - 'a']++;
        for (char c : t.toCharArray()) if (--cnt[c - 'a'] < 0) return false;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next(), t = sc.next();
        System.out.println(isAnagram(s, t) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function isAnagram(s, t) {
  // Write your code here
  return false;
}

const [s, t] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(isAnagram(s, t) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    cnt[s.charCodeAt(i) - 97]++;
    cnt[t.charCodeAt(i) - 97]--;
  }
  return cnt.every((c) => c === 0);
}

const [s, t] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(isAnagram(s, t) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 9,
    title: "Longest Common Prefix",
    difficulty: "easy",
    tags: "String",
    subTags: ["Trie"],
    description:
      "Write a function to find the longest common prefix string amongst an array of n strings. If there is no common prefix, output NONE.\n\nInput Format:\nFirst line: integer n\nNext n lines: one string per line\n\nOutput Format:\nThe longest common prefix string, or NONE if empty.",
    constraints: ["1 <= n <= 200", "1 <= strs[i].length <= 200"],
    hints: ["Compare characters column by column across all strings.", "Stop as soon as a string ends or characters differ."],
    editorial: "Sort the array and compare only the first and last strings, or scan character positions 0..len(strs[0])-1 across all strings.",
    timeComplexity: "O(S)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "3\nflower\nflow\nflight", output: "fl", explanation: "All three strings start with 'fl'." },
      { input: "3\ndog\nracecar\ncar", output: "NONE", explanation: "There is no common prefix." },
    ],
    hidden: [
      { input: "1\nalone", output: "alone" },
      { input: "3\ninterspecies\ninterstellar\ninterstate", output: "inters" },
      { input: "2\na\nb", output: "NONE" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

string longestCommonPrefix(vector<string>& strs) {
    // Write your code here
    return "";
}

int main() {
    int n; cin >> n;
    vector<string> strs(n);
    for (int i = 0; i < n; i++) cin >> strs[i];
    string res = longestCommonPrefix(strs);
    cout << (res.empty() ? "NONE" : res) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

string longestCommonPrefix(vector<string>& strs) {
    sort(strs.begin(), strs.end());
    string &a = strs.front(), &b = strs.back();
    int i = 0;
    while (i < (int)a.size() && i < (int)b.size() && a[i] == b[i]) i++;
    return a.substr(0, i);
}

int main() {
    int n; cin >> n;
    vector<string> strs(n);
    for (int i = 0; i < n; i++) cin >> strs[i];
    string res = longestCommonPrefix(strs);
    cout << (res.empty() ? "NONE" : res) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static String longestCommonPrefix(String[] strs) {
        // Write your code here
        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] strs = new String[n];
        for (int i = 0; i < n; i++) strs[i] = sc.next();
        String res = longestCommonPrefix(strs);
        System.out.println(res.isEmpty() ? "NONE" : res);
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static String longestCommonPrefix(String[] strs) {
        Arrays.sort(strs);
        String a = strs[0], b = strs[strs.length - 1];
        int i = 0;
        while (i < a.length() && i < b.length() && a.charAt(i) == b.charAt(i)) i++;
        return a.substring(0, i);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] strs = new String[n];
        for (int i = 0; i < n; i++) strs[i] = sc.next();
        String res = longestCommonPrefix(strs);
        System.out.println(res.isEmpty() ? "NONE" : res);
    }
}`,
    jsStart: `const fs = require("fs");

function longestCommonPrefix(strs) {
  // Write your code here
  return "";
}

const tokens = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const res = longestCommonPrefix(tokens.slice(1, 1 + Number(tokens[0])));
console.log(res.length ? res : "NONE");`,
    jsSol: `const fs = require("fs");

function longestCommonPrefix(strs) {
  strs.sort();
  const a = strs[0], b = strs[strs.length - 1];
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return a.slice(0, i);
}

const tokens = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const res = longestCommonPrefix(tokens.slice(1, 1 + Number(tokens[0])));
console.log(res.length ? res : "NONE");`,
  }),

  buildProblem({
    problemNumber: 10,
    title: "Group Anagrams",
    difficulty: "medium",
    tags: "String",
    subTags: ["Hash Table", "Sorting"],
    description:
      "Given n strings, group the anagrams together. Sort words inside each group lexicographically, and sort the groups by their first word lexicographically.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated strings\n\nOutput Format:\nEach group on its own line, words separated by spaces.",
    constraints: ["1 <= n <= 10^4", "1 <= strs[i].length <= 100"],
    hints: ["Two words are anagrams if and only if their sorted character strings are identical.", "Use the sorted string as a hash map key."],
    editorial: "Group words by sorted-character signature in a map. Sort each group internally, then sort the list of groups by their first element.",
    timeComplexity: "O(n * k log k)",
    spaceComplexity: "O(n * k)",
    visible: [
      { input: "6\neat tea tan ate nat bat", output: "ate eat tea\nbat\nnat tan", explanation: "Three anagram groups sorted lexicographically." },
      { input: "1\na", output: "a", explanation: "Single string forms one group." },
    ],
    hidden: [
      { input: "4\nabc bca cab xyz", output: "abc bca cab\nxyz" },
      { input: "3\nlisten silent enlist", output: "enlist listen silent" },
      { input: "3\na b c", output: "a\nb\nc" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<vector<string>> groupAnagrams(vector<string>& strs) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<string> strs(n);
    for (int i = 0; i < n; i++) cin >> strs[i];
    auto groups = groupAnagrams(strs);
    for (auto &g : groups) {
        for (int i = 0; i < (int)g.size(); i++) cout << g[i] << (i + 1 < (int)g.size() ? " " : "");
        cout << "\\n";
    }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> mp;
    for (auto &s : strs) {
        string key = s;
        sort(key.begin(), key.end());
        mp[key].push_back(s);
    }
    vector<vector<string>> res;
    for (auto &kv : mp) {
        sort(kv.second.begin(), kv.second.end());
        res.push_back(move(kv.second));
    }
    sort(res.begin(), res.end(), [](const auto &a, const auto &b) { return a[0] < b[0]; });
    return res;
}

int main() {
    int n; cin >> n;
    vector<string> strs(n);
    for (int i = 0; i < n; i++) cin >> strs[i];
    auto groups = groupAnagrams(strs);
    for (auto &g : groups) {
        for (int i = 0; i < (int)g.size(); i++) cout << g[i] << (i + 1 < (int)g.size() ? " " : "");
        cout << "\\n";
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static List<List<String>> groupAnagrams(String[] strs) {
        // Write your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] strs = new String[n];
        for (int i = 0; i < n; i++) strs[i] = sc.next();
        for (List<String> g : groupAnagrams(strs)) {
            System.out.println(String.join(" ", g));
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> mp = new HashMap<>();
        for (String s : strs) {
            char[] arr = s.toCharArray();
            Arrays.sort(arr);
            String key = new String(arr);
            mp.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        List<List<String>> res = new ArrayList<>();
        for (List<String> g : mp.values()) {
            Collections.sort(g);
            res.add(g);
        }
        res.sort(Comparator.comparing(a -> a.get(0)));
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] strs = new String[n];
        for (int i = 0; i < n; i++) strs[i] = sc.next();
        for (List<String> g : groupAnagrams(strs)) {
            System.out.println(String.join(" ", g));
        }
    }
}`,
    jsStart: `const fs = require("fs");

function groupAnagrams(strs) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const groups = groupAnagrams(t.slice(1, 1 + Number(t[0])));
console.log(groups.map(g => g.join(" ")).join("\\n"));`,
    jsSol: `const fs = require("fs");

function groupAnagrams(strs) {
  const mp = new Map();
  for (const s of strs) {
    const key = s.split("").sort().join("");
    if (!mp.has(key)) mp.set(key, []);
    mp.get(key).push(s);
  }
  const res = [];
  for (const g of mp.values()) {
    g.sort();
    res.push(g);
  }
  res.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const groups = groupAnagrams(t.slice(1, 1 + Number(t[0])));
console.log(groups.map(g => g.join(" ")).join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 11,
    title: "Longest Palindromic Substring",
    difficulty: "medium",
    tags: "String",
    subTags: ["Two Pointers", "Dynamic Programming"],
    description:
      "Given a string s, return the length of the longest palindromic substring in s.\n\nInput Format:\nSingle line string s.\n\nOutput Format:\nSingle integer representing the maximum palindrome length.",
    constraints: ["1 <= s.length <= 1000"],
    hints: ["Every palindrome expands symmetrically around its center.", "Consider both odd-length centers (i, i) and even-length centers (i, i+1)."],
    editorial: "Expand around each of the 2n - 1 possible centers and track the maximum length found.",
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "babad", output: "3", explanation: "'bab' or 'aba' has length 3." },
      { input: "cbbd", output: "2", explanation: "'bb' has length 2." },
    ],
    hidden: [
      { input: "a", output: "1" },
      { input: "racecar", output: "7" },
      { input: "abcdef", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int longestPalindromeLen(const string& s) {
    // Write your code here
    return 1;
}

int main() {
    string s; cin >> s;
    cout << longestPalindromeLen(s) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int longestPalindromeLen(const string& s) {
    int n = s.size(), best = 1;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
        best = max(best, r - l - 1);
    };
    for (int i = 0; i < n; i++) {
        expand(i, i);
        expand(i, i + 1);
    }
    return best;
}

int main() {
    string s; cin >> s;
    cout << longestPalindromeLen(s) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int longestPalindromeLen(String s) {
        // Write your code here
        return 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        System.out.println(longestPalindromeLen(s));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static int expand(String s, int l, int r) {
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
        return r - l - 1;
    }
    public static int longestPalindromeLen(String s) {
        int best = 1;
        for (int i = 0; i < s.length(); i++) {
            best = Math.max(best, expand(s, i, i));
            best = Math.max(best, expand(s, i, i + 1));
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        System.out.println(longestPalindromeLen(s));
    }
}`,
    jsStart: `const fs = require("fs");

function longestPalindromeLen(s) {
  // Write your code here
  return 1;
}

const s = fs.readFileSync(0, "utf8").trim();
console.log(longestPalindromeLen(s));`,
    jsSol: `const fs = require("fs");

function longestPalindromeLen(s) {
  let best = 1;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    if (r - l - 1 > best) best = r - l - 1;
  };
  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return best;
}

const s = fs.readFileSync(0, "utf8").trim();
console.log(longestPalindromeLen(s));`,
  }),

  buildProblem({
    problemNumber: 12,
    title: "String Compression",
    difficulty: "medium",
    tags: "String",
    subTags: ["Two Pointers"],
    description:
      "Given a string s, compress consecutive repeating characters using the format char followed by count (omit count if count == 1). Output the compressed string.\n\nInput Format:\nSingle string s.\n\nOutput Format:\nCompressed string.",
    constraints: ["1 <= s.length <= 2000"],
    hints: ["Read consecutive runs of identical characters using two pointers.", "Append the character, and if run length > 1, append the run length."],
    editorial: "Walk through the string with index i; find the end j of the current character group. Append s[i] and if j - i > 1 append (j - i).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "aabbccc", output: "a2b2c3", explanation: "aa -> a2, bb -> b2, ccc -> c3." },
      { input: "abbbbbbbbbbbb", output: "ab12", explanation: "Single 'a' stays 'a', twelve 'b's become 'b12'." },
    ],
    hidden: [
      { input: "a", output: "a" },
      { input: "abc", output: "abc" },
      { input: "zzzzzz", output: "z6" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

string compressString(const string& s) {
    // Write your code here
    return s;
}

int main() {
    string s; cin >> s;
    cout << compressString(s) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

string compressString(const string& s) {
    string out;
    int n = s.size(), i = 0;
    while (i < n) {
        int j = i;
        while (j < n && s[j] == s[i]) j++;
        out += s[i];
        if (j - i > 1) out += to_string(j - i);
        i = j;
    }
    return out;
}

int main() {
    string s; cin >> s;
    cout << compressString(s) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static String compressString(String s) {
        // Write your code here
        return s;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(compressString(sc.next()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static String compressString(String s) {
        StringBuilder sb = new StringBuilder();
        int n = s.length(), i = 0;
        while (i < n) {
            int j = i;
            while (j < n && s.charAt(j) == s.charAt(i)) j++;
            sb.append(s.charAt(i));
            if (j - i > 1) sb.append(j - i);
            i = j;
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(compressString(sc.next()));
    }
}`,
    jsStart: `const fs = require("fs");

function compressString(s) {
  // Write your code here
  return s;
}

console.log(compressString(fs.readFileSync(0, "utf8").trim()));`,
    jsSol: `const fs = require("fs");

function compressString(s) {
  let out = "", i = 0;
  while (i < s.length) {
    let j = i;
    while (j < s.length && s[j] === s[i]) j++;
    out += s[i] + (j - i > 1 ? String(j - i) : "");
    i = j;
  }
  return out;
}

console.log(compressString(fs.readFileSync(0, "utf8").trim()));`,
  }),

  // ======================== 3. HASH TABLE (13-18) ========================
  buildProblem({
    problemNumber: 13,
    title: "Contains Duplicate",
    difficulty: "easy",
    tags: "Hash Table",
    subTags: ["Array"],
    description:
      "Given an integer array nums, return true if any value appears at least twice in the array, and false if every element is distinct.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= n <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    hints: ["Insert elements into a HashSet as you traverse.", "If an element is already in the set, return true immediately."],
    editorial: "Use a hash set to track seen elements in O(n) time and O(n) space.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "4\n1 2 3 1", output: "true", explanation: "1 appears twice." },
      { input: "4\n1 2 3 4", output: "false", explanation: "All elements are distinct." },
    ],
    hidden: [
      { input: "1\n99", output: "false" },
      { input: "6\n-5 -5 0 1 2 3", output: "true" },
      { input: "5\n10 20 30 40 50", output: "false" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool containsDuplicate(vector<int>& nums) {
    // Write your code here
    return false;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << (containsDuplicate(a) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> s;
    for (int x : nums) {
        if (!s.insert(x).second) return true;
    }
    return false;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << (containsDuplicate(a) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean containsDuplicate(int[] nums) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(containsDuplicate(a) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean containsDuplicate(int[] nums) {
        Set<Integer> s = new HashSet<>();
        for (int x : nums) if (!s.add(x)) return true;
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(containsDuplicate(a) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function containsDuplicate(nums) {
  // Write your code here
  return false;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(containsDuplicate(t.slice(1, 1 + t[0])) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(containsDuplicate(t.slice(1, 1 + t[0])) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 14,
    title: "Majority Element",
    difficulty: "easy",
    tags: "Hash Table",
    subTags: ["Array", "Boyer-Moore"],
    description:
      "Given an array nums of size n, return the majority element (the element that appears more than floor(n / 2) times). You may assume the majority element always exists.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\nThe majority element.",
    constraints: ["1 <= n <= 5 * 10^4"],
    hints: ["Count occurrences in a hash map, or try Boyer-Moore Voting for O(1) space.", "In Boyer-Moore, cancel out pairs of distinct elements."],
    editorial: "Boyer-Moore Majority Vote keeps a candidate and counter: increment when seeing candidate, decrement otherwise, resetting candidate when counter hits 0.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "3\n3 2 3", output: "3", explanation: "3 appears 2 times (> 3/2)." },
      { input: "7\n2 2 1 1 1 2 2", output: "2", explanation: "2 appears 4 times (> 7/2)." },
    ],
    hidden: [
      { input: "1\n7", output: "7" },
      { input: "5\n-1 -1 2 -1 3", output: "-1" },
      { input: "5\n1 2 1 2 1", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int majorityElement(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << majorityElement(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int majorityElement(vector<int>& nums) {
    int cand = 0, cnt = 0;
    for (int x : nums) {
        if (cnt == 0) cand = x;
        cnt += (x == cand ? 1 : -1);
    }
    return cand;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << majorityElement(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int majorityElement(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(majorityElement(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int majorityElement(int[] nums) {
        int cand = 0, cnt = 0;
        for (int x : nums) {
            if (cnt == 0) cand = x;
            cnt += (x == cand ? 1 : -1);
        }
        return cand;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(majorityElement(a));
    }
}`,
    jsStart: `const fs = require("fs");

function majorityElement(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(majorityElement(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function majorityElement(nums) {
  let cand = 0, cnt = 0;
  for (const x of nums) {
    if (cnt === 0) cand = x;
    cnt += x === cand ? 1 : -1;
  }
  return cand;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(majorityElement(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 15,
    title: "Subarray Sum Equals K",
    difficulty: "medium",
    tags: "Hash Table",
    subTags: ["Prefix Sum"],
    description:
      "Given an array of integers nums and an integer k, return the total number of contiguous subarrays whose sum equals k.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n space-separated integers\n\nOutput Format:\nSingle integer count.",
    constraints: ["1 <= n <= 2 * 10^4", "-1000 <= nums[i] <= 1000"],
    hints: ["Numbers can be negative, so sliding window alone will not work.", "Store prefix sum frequencies in a hash map and look up (prefixSum - k)."],
    editorial: "Initialize freq[0] = 1. As you accumulate prefixSum, add freq[prefixSum - k] to the answer, then increment freq[prefixSum].",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "3 2\n1 1 1", output: "2", explanation: "Subarrays [1,1] at indices (0..1) and (1..2) sum to 2." },
      { input: "3 3\n1 2 3", output: "2", explanation: "[1,2] and [3] sum to 3." },
    ],
    hidden: [
      { input: "4 0\n1 -1 1 -1", output: "4" },
      { input: "1 0\n0", output: "1" },
      { input: "5 5\n5 0 5 -5 5", output: "8" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int subarraySum(vector<int>& nums, int k) {
    // Write your code here
    return 0;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << subarraySum(a, k) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int subarraySum(vector<int>& nums, int k) {
    unordered_map<long long, int> freq;
    freq[0] = 1;
    long long pref = 0;
    int ans = 0;
    for (int x : nums) {
        pref += x;
        if (freq.count(pref - k)) ans += freq[pref - k];
        freq[pref]++;
    }
    return ans;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << subarraySum(a, k) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int subarraySum(int[] nums, int k) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(subarraySum(a, k));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int subarraySum(int[] nums, int k) {
        Map<Long, Integer> freq = new HashMap<>();
        freq.put(0L, 1);
        long pref = 0;
        int ans = 0;
        for (int x : nums) {
            pref += x;
            ans += freq.getOrDefault(pref - k, 0);
            freq.put(pref, freq.getOrDefault(pref, 0) + 1);
        }
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(subarraySum(a, k));
    }
}`,
    jsStart: `const fs = require("fs");

function subarraySum(nums, k) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(subarraySum(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function subarraySum(nums, k) {
  const freq = new Map([[0, 1]]);
  let pref = 0, ans = 0;
  for (const x of nums) {
    pref += x;
    ans += freq.get(pref - k) || 0;
    freq.set(pref, (freq.get(pref) || 0) + 1);
  }
  return ans;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(subarraySum(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 16,
    title: "Longest Consecutive Sequence",
    difficulty: "medium",
    tags: "Hash Table",
    subTags: ["Array", "Union Find"],
    description:
      "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence in O(n) time.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers (omitted if n == 0)\n\nOutput Format:\nSingle integer length.",
    constraints: ["0 <= n <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    hints: ["Put all numbers in a HashSet.", "Only start counting a sequence from x if (x - 1) is NOT in the set."],
    editorial: "Insert all numbers into an unordered set. Iterate over set elements; whenever x - 1 is absent, count consecutive x + 1, x + 2, ... and track the maximum streak.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "6\n100 4 200 1 3 2", output: "4", explanation: "Longest consecutive sequence is [1, 2, 3, 4]." },
      { input: "10\n0 3 7 2 5 8 4 6 0 1", output: "9", explanation: "Sequence 0..8 has length 9." },
    ],
    hidden: [
      { input: "0", output: "0" },
      { input: "4\n10 20 30 40", output: "1" },
      { input: "5\n1 2 2 3 4", output: "4" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int longestConsecutive(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << longestConsecutive(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int longestConsecutive(vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int best = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int cur = x;
            while (s.count(cur + 1)) cur++;
            best = max(best, cur - x + 1);
        }
    }
    return best;
}

int main() {
    int n; if (!(cin >> n)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << longestConsecutive(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int longestConsecutive(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(longestConsecutive(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int longestConsecutive(int[] nums) {
        Set<Integer> s = new HashSet<>();
        for (int x : nums) s.add(x);
        int best = 0;
        for (int x : s) {
            if (!s.contains(x - 1)) {
                int cur = x;
                while (s.contains(cur + 1)) cur++;
                best = Math.max(best, cur - x + 1);
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(longestConsecutive(a));
    }
}`,
    jsStart: `const fs = require("fs");

function longestConsecutive(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(longestConsecutive(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function longestConsecutive(nums) {
  const s = new Set(nums);
  let best = 0;
  for (const x of s) {
    if (!s.has(x - 1)) {
      let cur = x;
      while (s.has(cur + 1)) cur++;
      if (cur - x + 1 > best) best = cur - x + 1;
    }
  }
  return best;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(longestConsecutive(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 17,
    title: "Top K Frequent Elements",
    difficulty: "medium",
    tags: "Hash Table",
    subTags: ["Heaps", "Bucket Sort"],
    description:
      "Given an integer array nums and an integer k, return the k most frequent elements sorted in ascending order.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n space-separated integers\n\nOutput Format:\nk space-separated integers sorted ascending.",
    constraints: ["1 <= n <= 10^5", "k is in [1, number of unique elements]", "Answer is unique."],
    hints: ["Build a frequency map first.", "Use bucket sort by frequency (size n+1) or a min-heap of size k, then sort the k selected values."],
    editorial: "Count frequencies in a hash map, place elements into frequency buckets 1..n, collect top k from highest bucket down, and sort ascending for deterministic output.",
    timeComplexity: "O(n + k log k)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "6 2\n1 1 1 2 2 3", output: "1 2", explanation: "1 appears 3 times and 2 appears 2 times." },
      { input: "1 1\n1", output: "1", explanation: "1 is the only element." },
    ],
    hidden: [
      { input: "7 2\n4 1 -1 2 -1 2 3", output: "-1 2" },
      { input: "5 3\n5 5 3 3 1", output: "1 3 5" },
      { input: "4 1\n9 8 9 7", output: "9" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> topKFrequent(vector<int>& nums, int k) {
    // Write your code here
    return {};
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = topKFrequent(a, k);
    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i + 1 < (int)res.size() ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    for (int x : nums) freq[x]++;
    vector<vector<int>> buckets(nums.size() + 1);
    for (auto &kv : freq) buckets[kv.second].push_back(kv.first);
    vector<int> res;
    for (int f = (int)nums.size(); f >= 1 && (int)res.size() < k; f--) {
        for (int x : buckets[f]) {
            res.push_back(x);
            if ((int)res.size() == k) break;
        }
    }
    sort(res.begin(), res.end());
    return res;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = topKFrequent(a, k);
    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i + 1 < (int)res.size() ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] topKFrequent(int[] nums, int k) {
        // Write your code here
        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] res = topKFrequent(a, k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            if (i > 0) sb.append(" ");
            sb.append(res[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) freq.put(x, freq.getOrDefault(x, 0) + 1);
        List<Integer>[] buckets = new List[nums.length + 1];
        for (var e : freq.entrySet()) {
            int f = e.getValue();
            if (buckets[f] == null) buckets[f] = new ArrayList<>();
            buckets[f].add(e.getKey());
        }
        int[] res = new int[k];
        int idx = 0;
        for (int f = nums.length; f >= 1 && idx < k; f--) {
            if (buckets[f] != null) {
                for (int x : buckets[f]) {
                    res[idx++] = x;
                    if (idx == k) break;
                }
            }
        }
        Arrays.sort(res);
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] res = topKFrequent(a, k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            if (i > 0) sb.append(" ");
            sb.append(res[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function topKFrequent(nums, k) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(topKFrequent(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
    jsSol: `const fs = require("fs");

function topKFrequent(nums, k) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, f] of freq.entries()) buckets[f].push(val);
  const res = [];
  for (let f = nums.length; f >= 1 && res.length < k; f--) {
    for (const x of buckets[f]) {
      res.push(x);
      if (res.length === k) break;
    }
  }
  return res.sort((a, b) => a - b);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(topKFrequent(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
  }),

  buildProblem({
    problemNumber: 18,
    title: "First Unique Character in a String",
    difficulty: "easy",
    tags: "Hash Table",
    subTags: ["String"],
    description:
      "Given a lowercase string s, find the first non-repeating character in it and return its 0-based index. If it does not exist, return -1.\n\nInput Format:\nSingle string s.\n\nOutput Format:\nSingle integer index or -1.",
    constraints: ["1 <= s.length <= 10^5"],
    hints: ["Pass 1: count frequency of all 26 letters.", "Pass 2: find the earliest index whose character has frequency 1."],
    editorial: "Two linear passes with a 26-element frequency array find the first index with count == 1 in O(n) time and O(1) space.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "leetcode", output: "0", explanation: "'l' at index 0 occurs only once." },
      { input: "loveleetcode", output: "2", explanation: "'v' at index 2 is the first unique character." },
    ],
    hidden: [
      { input: "aabb", output: "-1" },
      { input: "z", output: "0" },
      { input: "aadadaad", output: "-1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int firstUniqChar(const string& s) {
    // Write your code here
    return -1;
}

int main() {
    string s; cin >> s;
    cout << firstUniqChar(s) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int firstUniqChar(const string& s) {
    int cnt[26] = {0};
    for (char c : s) cnt[c - 'a']++;
    for (int i = 0; i < (int)s.size(); i++) {
        if (cnt[s[i] - 'a'] == 1) return i;
    }
    return -1;
}

int main() {
    string s; cin >> s;
    cout << firstUniqChar(s) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int firstUniqChar(String s) {
        // Write your code here
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(firstUniqChar(sc.next()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int firstUniqChar(String s) {
        int[] cnt = new int[26];
        for (char c : s.toCharArray()) cnt[c - 'a']++;
        for (int i = 0; i < s.length(); i++) {
            if (cnt[s.charAt(i) - 'a'] == 1) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(firstUniqChar(sc.next()));
    }
}`,
    jsStart: `const fs = require("fs");

function firstUniqChar(s) {
  // Write your code here
  return -1;
}

console.log(firstUniqChar(fs.readFileSync(0, "utf8").trim()));`,
    jsSol: `const fs = require("fs");

function firstUniqChar(s) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  for (let i = 0; i < s.length; i++) {
    if (cnt[s.charCodeAt(i) - 97] === 1) return i;
  }
  return -1;
}

console.log(firstUniqChar(fs.readFileSync(0, "utf8").trim()));`,
  }),
];

module.exports = batch1;
