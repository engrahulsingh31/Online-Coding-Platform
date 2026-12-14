const { buildProblem } = require("../problemBuilder");

const batch2 = [
  // ======================== 4. TWO POINTERS (19-24) ========================
  buildProblem({
    problemNumber: 19,
    title: "Two Sum II - Sorted Array",
    difficulty: "easy",
    tags: "Two Pointers",
    subTags: ["Array", "Binary Search"],
    description:
      "Given a 1-indexed sorted array of integers numbers and a target, find two numbers such that they add up to target. Return their 1-based indices.\n\nInput Format:\nFirst line: integers n and target\nSecond line: n sorted space-separated integers\n\nOutput Format:\nTwo 1-based indices i j.",
    constraints: ["2 <= n <= 3 * 10^4", "Array is sorted in non-decreasing order."],
    hints: ["Start pointers at left = 0 and right = n - 1.", "If sum > target move right down; if sum < target move left up."],
    editorial: "Because the array is sorted, shrinking the window from the left increases the sum and shrinking from the right decreases it, finding the unique pair in O(n) time and O(1) space.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "4 9\n2 7 11 15", output: "1 2", explanation: "2 + 7 = 9, 1-based indices are 1 and 2." },
      { input: "3 6\n2 3 4", output: "1 3", explanation: "2 + 4 = 6, 1-based indices are 1 and 3." },
    ],
    hidden: [
      { input: "2 -1\n-1 0", output: "1 2" },
      { input: "5 11\n1 2 4 7 11", output: "3 4" },
      { input: "4 8\n1 3 5 9", output: "2 3" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

pair<int,int> twoSumSorted(vector<int>& a, int target) {
    // Write your code here
    return {1, 2};
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto p = twoSumSorted(a, t);
    cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

pair<int,int> twoSumSorted(vector<int>& a, int target) {
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        long long s = (long long)a[l] + a[r];
        if (s == target) return {l + 1, r + 1};
        if (s < target) l++; else r--;
    }
    return {1, 2};
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto p = twoSumSorted(a, t);
    cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] twoSumSorted(int[] a, int target) {
        // Write your code here
        return new int[]{1, 2};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] ans = twoSumSorted(a, t);
        System.out.println(ans[0] + " " + ans[1]);
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] twoSumSorted(int[] a, int target) {
        int l = 0, r = a.length - 1;
        while (l < r) {
            long s = (long)a[l] + a[r];
            if (s == target) return new int[]{l + 1, r + 1};
            if (s < target) l++; else r--;
        }
        return new int[]{1, 2};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] ans = twoSumSorted(a, t);
        System.out.println(ans[0] + " " + ans[1]);
    }
}`,
    jsStart: `const fs = require("fs");

function twoSumSorted(a, target) {
  // Write your code here
  return [1, 2];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(twoSumSorted(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
    jsSol: `const fs = require("fs");

function twoSumSorted(a, target) {
  let l = 0, r = a.length - 1;
  while (l < r) {
    const s = a[l] + a[r];
    if (s === target) return [l + 1, r + 1];
    if (s < target) l++; else r--;
  }
  return [1, 2];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(twoSumSorted(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
  }),

  buildProblem({
    problemNumber: 20,
    title: "Move Zeroes",
    difficulty: "easy",
    tags: "Two Pointers",
    subTags: ["Array"],
    description:
      "Given an integer array nums, move all 0s to the end while maintaining the relative order of the non-zero elements.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\nn space-separated integers after moving zeroes.",
    constraints: ["1 <= n <= 10^4"],
    hints: ["Keep a slow pointer pos indicating where the next non-zero element belongs.", "Swap nums[pos] and nums[i] whenever nums[i] != 0."],
    editorial: "Maintain a write index pos = 0. When encountering a non-zero element, swap it with nums[pos] and increment pos.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5\n0 1 0 3 12", output: "1 3 12 0 0", explanation: "Non-zero order [1,3,12] preserved, zeroes at end." },
      { input: "1\n0", output: "0", explanation: "Single zero stays 0." },
    ],
    hidden: [
      { input: "4\n0 0 0 1", output: "1 0 0 0" },
      { input: "4\n1 2 3 4", output: "1 2 3 4" },
      { input: "5\n4 0 5 0 0", output: "4 5 0 0 0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

void moveZeroes(vector<int>& nums) {
    // Write your code here
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    moveZeroes(a);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

void moveZeroes(vector<int>& nums) {
    int pos = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (nums[i] != 0) swap(nums[pos++], nums[i]);
    }
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    moveZeroes(a);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void moveZeroes(int[] nums) {
        // Write your code here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        moveZeroes(a);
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
    public static void moveZeroes(int[] nums) {
        int pos = 0;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] != 0) {
                int tmp = nums[pos]; nums[pos] = nums[i]; nums[i] = tmp;
                pos++;
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        moveZeroes(a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(" ");
            sb.append(a[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function moveZeroes(nums) {
  // Write your code here
  return nums;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(moveZeroes(t.slice(1, 1 + t[0])).join(" "));`,
    jsSol: `const fs = require("fs");

function moveZeroes(nums) {
  let pos = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[pos], nums[i]] = [nums[i], nums[pos]];
      pos++;
    }
  }
  return nums;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(moveZeroes(t.slice(1, 1 + t[0])).join(" "));`,
  }),

  buildProblem({
    problemNumber: 21,
    title: "Remove Duplicates from Sorted Array",
    difficulty: "easy",
    tags: "Two Pointers",
    subTags: ["Array"],
    description:
      "Given a sorted integer array nums, remove duplicates in-place and output the unique elements in sorted order.\n\nInput Format:\nFirst line: integer n\nSecond line: n sorted integers\n\nOutput Format:\nUnique elements separated by spaces.",
    constraints: ["1 <= n <= 3 * 10^4"],
    hints: ["Keep a write pointer k for the last unique element.", "Advance k only when nums[i] != nums[k]."],
    editorial: "Two pointers: slow pointer k tracks the end of the deduplicated prefix while fast pointer i scans forward.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "3\n1 1 2", output: "1 2", explanation: "Unique elements are 1 and 2." },
      { input: "10\n0 0 1 1 1 2 2 3 3 4", output: "0 1 2 3 4", explanation: "Unique elements are 0, 1, 2, 3, 4." },
    ],
    hidden: [
      { input: "1\n5", output: "5" },
      { input: "4\n2 2 2 2", output: "2" },
      { input: "5\n-3 -3 -1 0 0", output: "-3 -1 0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int removeDuplicates(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int k = removeDuplicates(a);
    for (int i = 0; i < k; i++) cout << a[i] << (i + 1 < k ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int removeDuplicates(vector<int>& nums) {
    int k = 1;
    for (int i = 1; i < (int)nums.size(); i++) {
        if (nums[i] != nums[i - 1]) nums[k++] = nums[i];
    }
    return k;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int k = removeDuplicates(a);
    for (int i = 0; i < k; i++) cout << a[i] << (i + 1 < k ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int removeDuplicates(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int k = removeDuplicates(a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < k; i++) {
            if (i > 0) sb.append(" ");
            sb.append(a[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int removeDuplicates(int[] nums) {
        int k = 1;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] != nums[i - 1]) nums[k++] = nums[i];
        }
        return k;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int k = removeDuplicates(a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < k; i++) {
            if (i > 0) sb.append(" ");
            sb.append(a[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function removeDuplicates(nums) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(removeDuplicates(t.slice(1, 1 + t[0])).join(" "));`,
    jsSol: `const fs = require("fs");

function removeDuplicates(nums) {
  let k = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1]) nums[k++] = nums[i];
  }
  return nums.slice(0, k);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(removeDuplicates(t.slice(1, 1 + t[0])).join(" "));`,
  }),

  buildProblem({
    problemNumber: 22,
    title: "Container With Most Water",
    difficulty: "medium",
    tags: "Two Pointers",
    subTags: ["Greedy", "Array"],
    description:
      "Given n vertical lines with heights h[0..n-1], find two lines that together with the x-axis form a container holding the most water.\n\nInput Format:\nFirst line: integer n\nSecond line: n non-negative integers\n\nOutput Format:\nSingle integer representing the maximum water area.",
    constraints: ["2 <= n <= 10^5", "0 <= height[i] <= 10^4"],
    hints: ["Start with the widest container (left = 0, right = n - 1).", "Move the pointer pointing to the shorter line inward."],
    editorial: "Area = (r - l) * min(h[l], h[r]). Moving the taller line cannot increase min height while decreasing width, so always advance the shorter side.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "9\n1 8 6 2 5 4 8 3 7", output: "49", explanation: "Lines at index 1 (8) and 8 (7) give area 7 * 7 = 49." },
      { input: "2\n1 1", output: "1", explanation: "Width 1, min height 1." },
    ],
    hidden: [
      { input: "5\n4 3 2 1 4", output: "16" },
      { input: "3\n1 2 1", output: "2" },
      { input: "4\n0 5 0 5", output: "10" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long maxArea(vector<int>& h) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    cout << maxArea(h) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long maxArea(vector<int>& h) {
    int l = 0, r = (int)h.size() - 1;
    long long best = 0;
    while (l < r) {
        best = max(best, 1LL * (r - l) * min(h[l], h[r]));
        if (h[l] < h[r]) l++; else r--;
    }
    return best;
}

int main() {
    int n; cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    cout << maxArea(h) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long maxArea(int[] h) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        System.out.println(maxArea(h));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long maxArea(int[] h) {
        int l = 0, r = h.length - 1;
        long best = 0;
        while (l < r) {
            best = Math.max(best, (long)(r - l) * Math.min(h[l], h[r]));
            if (h[l] < h[r]) l++; else r--;
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        System.out.println(maxArea(h));
    }
}`,
    jsStart: `const fs = require("fs");

function maxArea(h) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxArea(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function maxArea(h) {
  let l = 0, r = h.length - 1, best = 0;
  while (l < r) {
    const area = (r - l) * Math.min(h[l], h[r]);
    if (area > best) best = area;
    if (h[l] < h[r]) l++; else r--;
  }
  return best;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxArea(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 23,
    title: "3Sum",
    difficulty: "medium",
    tags: "Two Pointers",
    subTags: ["Array", "Sorting"],
    description:
      "Given an integer array nums, find all unique triplets [nums[i], nums[j], nums[k]] such that i, j, k are distinct and nums[i] + nums[j] + nums[k] == 0. Output each triplet sorted ascending, and triplets sorted lexicographically (or NONE if none exist).\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\nEach unique triplet on a line, or NONE.",
    constraints: ["3 <= n <= 3000", "-10^5 <= nums[i] <= 10^5"],
    hints: ["Sort the array first.", "Fix the first number nums[i], then use two pointers on [i+1 .. n-1] while skipping duplicates."],
    editorial: "Sort nums. Loop i from 0 to n-3 (skipping duplicate nums[i]). Run two-pointer 2Sum for target -nums[i], skipping duplicates on both pointers.",
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1) extra",
    visible: [
      { input: "6\n-1 0 1 2 -1 -4", output: "-1 -1 2\n-1 0 1", explanation: "Two unique triplets sum to 0." },
      { input: "3\n0 1 1", output: "NONE", explanation: "No triplet sums to 0." },
    ],
    hidden: [
      { input: "3\n0 0 0", output: "0 0 0" },
      { input: "5\n-2 0 1 1 2", output: "-2 0 2\n-2 1 1" },
      { input: "4\n1 2 -2 -1", output: "NONE" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> threeSum(vector<int>& nums) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = threeSum(a);
    if (res.empty()) cout << "NONE\\n";
    else for (auto &v : res) cout << v[0] << " " << v[1] << " " << v[2] << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    int n = nums.size();
    vector<vector<int>> res;
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            long long s = (long long)nums[i] + nums[l] + nums[r];
            if (s == 0) {
                res.push_back({nums[i], nums[l], nums[r]});
                while (l < r && nums[l] == nums[l + 1]) l++;
                while (l < r && nums[r] == nums[r - 1]) r--;
                l++; r--;
            } else if (s < 0) l++;
            else r--;
        }
    }
    return res;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = threeSum(a);
    if (res.empty()) cout << "NONE\\n";
    else for (auto &v : res) cout << v[0] << " " << v[1] << " " << v[2] << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static List<List<Integer>> threeSum(int[] nums) {
        // Write your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        var res = threeSum(a);
        if (res.isEmpty()) System.out.println("NONE");
        else for (var v : res) System.out.println(v.get(0) + " " + v.get(1) + " " + v.get(2));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        int n = nums.length;
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = n - 1;
            while (l < r) {
                long s = (long)nums[i] + nums[l] + nums[r];
                if (s == 0) {
                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++; r--;
                } else if (s < 0) l++;
                else r--;
            }
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        var res = threeSum(a);
        if (res.isEmpty()) System.out.println("NONE");
        else for (var v : res) System.out.println(v.get(0) + " " + v.get(1) + " " + v.get(2));
    }
}`,
    jsStart: `const fs = require("fs");

function threeSum(nums) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const res = threeSum(t.slice(1, 1 + t[0]));
console.log(res.length ? res.map(v => v.join(" ")).join("\\n") : "NONE");`,
    jsSol: `const fs = require("fs");

function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s === 0) {
        res.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l + 1]) l++;
        while (l < r && nums[r] === nums[r - 1]) r--;
        l++; r--;
      } else if (s < 0) l++;
      else r--;
    }
  }
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const res = threeSum(t.slice(1, 1 + t[0]));
console.log(res.length ? res.map(v => v.join(" ")).join("\\n") : "NONE");`,
  }),

  buildProblem({
    problemNumber: 24,
    title: "Trapping Rain Water",
    difficulty: "hard",
    tags: "Two Pointers",
    subTags: ["Stack", "Dynamic Programming"],
    description:
      "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.\n\nInput Format:\nFirst line: integer n\nSecond line: n non-negative integers\n\nOutput Format:\nSingle integer representing total trapped water.",
    constraints: ["1 <= n <= 2 * 10^4", "0 <= height[i] <= 10^5"],
    hints: ["Water at index i is min(maxLeft[i], maxRight[i]) - height[i].", "Use two pointers maintaining leftMax and rightMax in O(1) space."],
    editorial: "With two pointers l and r, track leftMax and rightMax. Always advance the side with the smaller height, adding (sideMax - height[side]) to the answer.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "12\n0 1 0 2 1 0 1 3 2 1 2 1", output: "6", explanation: "6 units of rain water are trapped between bars." },
      { input: "6\n4 2 0 3 2 5", output: "9", explanation: "Total trapped water is 9 units." },
    ],
    hidden: [
      { input: "1\n5", output: "0" },
      { input: "4\n1 2 3 4", output: "0" },
      { input: "5\n5 0 0 0 5", output: "15" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long trap(vector<int>& h) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    cout << trap(h) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long trap(vector<int>& h) {
    int l = 0, r = (int)h.size() - 1, lmax = 0, rmax = 0;
    long long water = 0;
    while (l < r) {
        if (h[l] <= h[r]) {
            lmax = max(lmax, h[l]);
            water += lmax - h[l];
            l++;
        } else {
            rmax = max(rmax, h[r]);
            water += rmax - h[r];
            r--;
        }
    }
    return water;
}

int main() {
    int n; cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    cout << trap(h) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long trap(int[] h) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        System.out.println(trap(h));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long trap(int[] h) {
        int l = 0, r = h.length - 1, lmax = 0, rmax = 0;
        long water = 0;
        while (l < r) {
            if (h[l] <= h[r]) {
                lmax = Math.max(lmax, h[l]);
                water += lmax - h[l];
                l++;
            } else {
                rmax = Math.max(rmax, h[r]);
                water += rmax - h[r];
                r--;
            }
        }
        return water;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        System.out.println(trap(h));
    }
}`,
    jsStart: `const fs = require("fs");

function trap(h) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(trap(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function trap(h) {
  let l = 0, r = h.length - 1, lmax = 0, rmax = 0, water = 0;
  while (l < r) {
    if (h[l] <= h[r]) {
      lmax = Math.max(lmax, h[l]);
      water += lmax - h[l++];
    } else {
      rmax = Math.max(rmax, h[r]);
      water += rmax - h[r--];
    }
  }
  return water;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(trap(t.slice(1, 1 + t[0])));`,
  }),

  // ======================== 5. SLIDING WINDOW (25-30) ========================
  buildProblem({
    problemNumber: 25,
    title: "Maximum Sum Subarray of Size K",
    difficulty: "easy",
    tags: "Sliding Window",
    subTags: ["Array"],
    description:
      "Given an integer array nums of length n and an integer k, find the maximum sum of any contiguous subarray of length k.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n space-separated integers\n\nOutput Format:\nSingle integer representing the maximum sum.",
    constraints: ["1 <= k <= n <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: ["Compute the sum of the first k elements.", "Slide the window by adding nums[i] and subtracting nums[i - k]."],
    editorial: "Fixed-size sliding window updates the sum in O(1) per step instead of recomputing k elements.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "6 4\n1 12 -5 -6 50 3", output: "51", explanation: "Window [12, -5, -6, 50] has sum 51." },
      { input: "1 1\n5", output: "5", explanation: "Window [5] has sum 5." },
    ],
    hidden: [
      { input: "5 2\n2 1 5 1 3", output: "6" },
      { input: "4 4\n-1 -2 -3 -4", output: "-10" },
      { input: "5 3\n10 -2 8 4 -1", output: "16" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long maxSumK(vector<int>& nums, int k) {
    // Write your code here
    return 0;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << maxSumK(a, k) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long maxSumK(vector<int>& nums, int k) {
    long long sum = 0;
    for (int i = 0; i < k; i++) sum += nums[i];
    long long best = sum;
    for (int i = k; i < (int)nums.size(); i++) {
        sum += nums[i] - nums[i - k];
        best = max(best, sum);
    }
    return best;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << maxSumK(a, k) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long maxSumK(int[] nums, int k) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(maxSumK(a, k));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long maxSumK(int[] nums, int k) {
        long sum = 0;
        for (int i = 0; i < k; i++) sum += nums[i];
        long best = sum;
        for (int i = k; i < nums.length; i++) {
            sum += nums[i] - nums[i - k];
            best = Math.max(best, sum);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(maxSumK(a, k));
    }
}`,
    jsStart: `const fs = require("fs");

function maxSumK(nums, k) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxSumK(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function maxSumK(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    if (sum > best) best = sum;
  }
  return best;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxSumK(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 26,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "medium",
    tags: "Sliding Window",
    subTags: ["String", "Hash Table"],
    description:
      "Given a string s, find the length of the longest substring without repeating characters.\n\nInput Format:\nSingle string s (may contain spaces or symbols).\n\nOutput Format:\nSingle integer length.",
    constraints: ["0 <= s.length <= 5 * 10^4"],
    hints: ["Keep a map of each character's latest index.", "Jump the left pointer to max(left, lastSeen[c] + 1) when a duplicate enters the window."],
    editorial: "Maintain window [left, right] and lastSeen array of size 256. Update left = max(left, lastSeen[ch] + 1) and record right - left + 1.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "abcabcbb", output: "3", explanation: "Longest substring is 'abc' with length 3." },
      { input: "bbbbb", output: "1", explanation: "Longest substring is 'b' with length 1." },
    ],
    hidden: [
      { input: "pwwkew", output: "3" },
      { input: "dvdf", output: "3" },
      { input: "abcdefg", output: "7" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLongestSubstring(const string& s) {
    // Write your code here
    return 0;
}

int main() {
    string s;
    getline(cin, s);
    cout << lengthOfLongestSubstring(s) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLongestSubstring(const string& s) {
    vector<int> last(256, -1);
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        unsigned char c = s[right];
        if (last[c] >= left) left = last[c] + 1;
        last[c] = right;
        best = max(best, right - left + 1);
    }
    return best;
}

int main() {
    string s;
    getline(cin, s);
    cout << lengthOfLongestSubstring(s) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int lengthOfLongestSubstring(String s) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(lengthOfLongestSubstring(s));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int lengthOfLongestSubstring(String s) {
        int[] last = new int[256];
        Arrays.fill(last, -1);
        int left = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            int c = s.charAt(r);
            if (last[c] >= left) left = last[c] + 1;
            last[c] = r;
            best = Math.max(best, r - left + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(lengthOfLongestSubstring(s));
    }
}`,
    jsStart: `const fs = require("fs");

function lengthOfLongestSubstring(s) {
  // Write your code here
  return 0;
}

const s = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");
console.log(lengthOfLongestSubstring(s));`,
    jsSol: `const fs = require("fs");

function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    const ch = s[r];
    if (last.has(ch) && last.get(ch) >= left) left = last.get(ch) + 1;
    last.set(ch, r);
    best = Math.max(best, r - left + 1);
  }
  return best;
}

const s = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");
console.log(lengthOfLongestSubstring(s));`,
  }),

  buildProblem({
    problemNumber: 27,
    title: "Minimum Size Subarray Sum",
    difficulty: "medium",
    tags: "Sliding Window",
    subTags: ["Array", "Two Pointers"],
    description:
      "Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. Return 0 if no such subarray exists.\n\nInput Format:\nFirst line: integers n and target\nSecond line: n positive integers\n\nOutput Format:\nMinimal length or 0.",
    constraints: ["1 <= n <= 10^5", "1 <= nums[i] <= 10^4", "1 <= target <= 10^9"],
    hints: ["Because all numbers are positive, expanding right increases sum and shrinking left decreases sum.", "Shrink from left as long as windowSum >= target."],
    editorial: "Expand right adding nums[right]. While sum >= target, record min length (right - left + 1) and subtract nums[left++].",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "6 7\n2 3 1 2 4 3", output: "2", explanation: "Subarray [4,3] has sum >= 7 and minimal length 2." },
      { input: "3 4\n1 4 4", output: "1", explanation: "[4] satisfies target with length 1." },
    ],
    hidden: [
      { input: "8 11\n1 1 1 1 1 1 1 1", output: "0" },
      { input: "4 15\n5 5 5 5", output: "3" },
      { input: "5 10\n2 2 2 2 10", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int minSubArrayLen(int target, vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n, target; cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << minSubArrayLen(target, a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int minSubArrayLen(int target, vector<int>& nums) {
    int l = 0, ans = INT_MAX;
    long long sum = 0;
    for (int r = 0; r < (int)nums.size(); r++) {
        sum += nums[r];
        while (sum >= target) {
            ans = min(ans, r - l + 1);
            sum -= nums[l++];
        }
    }
    return ans == INT_MAX ? 0 : ans;
}

int main() {
    int n, target; cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << minSubArrayLen(target, a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int minSubArrayLen(int target, int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), target = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(minSubArrayLen(target, a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int minSubArrayLen(int target, int[] nums) {
        int l = 0, ans = Integer.MAX_VALUE;
        long sum = 0;
        for (int r = 0; r < nums.length; r++) {
            sum += nums[r];
            while (sum >= target) {
                ans = Math.min(ans, r - l + 1);
                sum -= nums[l++];
            }
        }
        return ans == Integer.MAX_VALUE ? 0 : ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), target = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(minSubArrayLen(target, a));
    }
}`,
    jsStart: `const fs = require("fs");

function minSubArrayLen(target, nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(minSubArrayLen(t[1], t.slice(2, 2 + t[0])));`,
    jsSol: `const fs = require("fs");

function minSubArrayLen(target, nums) {
  let l = 0, sum = 0, ans = Infinity;
  for (let r = 0; r < nums.length; r++) {
    sum += nums[r];
    while (sum >= target) {
      ans = Math.min(ans, r - l + 1);
      sum -= nums[l++];
    }
  }
  return ans === Infinity ? 0 : ans;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(minSubArrayLen(t[1], t.slice(2, 2 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 28,
    title: "Max Consecutive Ones III",
    difficulty: "medium",
    tags: "Sliding Window",
    subTags: ["Array"],
    description:
      "Given a binary array nums and an integer k, return the maximum number of consecutive 1s in the array if you can flip at most k 0s.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n integers (0 or 1)\n\nOutput Format:\nSingle integer max length.",
    constraints: ["1 <= n <= 10^5", "0 <= k <= n"],
    hints: ["Find the longest window containing at most k zeroes.", "When zeroCount > k, advance the left pointer until zeroCount <= k."],
    editorial: "Track count of zeroes in [left, right]. Whenever zeroes > k, shrink from left until zeroes <= k, updating max(right - left + 1).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "11 2\n1 1 1 0 0 0 1 1 1 1 0", output: "6", explanation: "Flipping the two zeroes at indices 5 and 10 yields 6 ones." },
      { input: "5 0\n1 0 1 1 0", output: "2", explanation: "No flips allowed, max consecutive 1s is 2." },
    ],
    hidden: [
      { input: "5 5\n0 0 0 0 0", output: "5" },
      { input: "6 1\n1 0 1 0 1 1", output: "4" },
      { input: "4 2\n1 1 1 1", output: "4" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int longestOnes(vector<int>& nums, int k) {
    // Write your code here
    return 0;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << longestOnes(a, k) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int longestOnes(vector<int>& nums, int k) {
    int l = 0, zeros = 0, best = 0;
    for (int r = 0; r < (int)nums.size(); r++) {
        if (nums[r] == 0) zeros++;
        while (zeros > k) {
            if (nums[l] == 0) zeros--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    return best;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << longestOnes(a, k) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int longestOnes(int[] nums, int k) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(longestOnes(a, k));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int longestOnes(int[] nums, int k) {
        int l = 0, zeros = 0, best = 0;
        for (int r = 0; r < nums.length; r++) {
            if (nums[r] == 0) zeros++;
            while (zeros > k) {
                if (nums[l] == 0) zeros--;
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(longestOnes(a, k));
    }
}`,
    jsStart: `const fs = require("fs");

function longestOnes(nums, k) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(longestOnes(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function longestOnes(nums, k) {
  let l = 0, zeros = 0, best = 0;
  for (let r = 0; r < nums.length; r++) {
    if (nums[r] === 0) zeros++;
    while (zeros > k) {
      if (nums[l] === 0) zeros--;
      l++;
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(longestOnes(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 29,
    title: "Permutation in String",
    difficulty: "medium",
    tags: "Sliding Window",
    subTags: ["String", "Hash Table"],
    description:
      "Given two lowercase strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.\n\nInput Format:\nFirst line: string s1\nSecond line: string s2\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= s1.length, s2.length <= 10^4"],
    hints: ["Use a fixed-size sliding window of length s1.length over s2.", "Compare the 26-letter frequency arrays."],
    editorial: "Count frequencies in s1 and the first len(s1) chars of s2, then slide the window one char at a time comparing frequencies.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "ab\neidbaooo", output: "true", explanation: "s2 contains 'ba', a permutation of 'ab'." },
      { input: "ab\neidboaoo", output: "false", explanation: "No permutation of 'ab' exists in s2." },
    ],
    hidden: [
      { input: "abc\ncba", output: "true" },
      { input: "abcd\nabc", output: "false" },
      { input: "adc\ndcda", output: "true" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool checkInclusion(string s1, string s2) {
    // Write your code here
    return false;
}

int main() {
    string s1, s2; cin >> s1 >> s2;
    cout << (checkInclusion(s1, s2) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool checkInclusion(string s1, string s2) {
    if (s1.size() > s2.size()) return false;
    vector<int> c1(26, 0), c2(26, 0);
    for (int i = 0; i < (int)s1.size(); i++) {
        c1[s1[i] - 'a']++;
        c2[s2[i] - 'a']++;
    }
    if (c1 == c2) return true;
    for (int i = s1.size(); i < (int)s2.size(); i++) {
        c2[s2[i] - 'a']++;
        c2[s2[i - s1.size()] - 'a']--;
        if (c1 == c2) return true;
    }
    return false;
}

int main() {
    string s1, s2; cin >> s1 >> s2;
    cout << (checkInclusion(s1, s2) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean checkInclusion(String s1, String s2) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(checkInclusion(sc.next(), sc.next()) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean checkInclusion(String s1, String s2) {
        if (s1.length() > s2.length()) return false;
        int[] c1 = new int[26], c2 = new int[26];
        for (int i = 0; i < s1.length(); i++) {
            c1[s1.charAt(i) - 'a']++;
            c2[s2.charAt(i) - 'a']++;
        }
        if (Arrays.equals(c1, c2)) return true;
        for (int i = s1.length(); i < s2.length(); i++) {
            c2[s2.charAt(i) - 'a']++;
            c2[s2.charAt(i - s1.length()) - 'a']--;
            if (Arrays.equals(c1, c2)) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(checkInclusion(sc.next(), sc.next()) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function checkInclusion(s1, s2) {
  // Write your code here
  return false;
}

const [s1, s2] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(checkInclusion(s1, s2) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const c1 = new Array(26).fill(0), c2 = new Array(26).fill(0);
  for (let i = 0; i < s1.length; i++) {
    c1[s1.charCodeAt(i) - 97]++;
    c2[s2.charCodeAt(i) - 97]++;
  }
  const eq = () => c1.every((v, i) => v === c2[i]);
  if (eq()) return true;
  for (let i = s1.length; i < s2.length; i++) {
    c2[s2.charCodeAt(i) - 97]++;
    c2[s2.charCodeAt(i - s1.length) - 97]--;
    if (eq()) return true;
  }
  return false;
}

const [s1, s2] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(checkInclusion(s1, s2) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 30,
    title: "Sliding Window Maximum",
    difficulty: "hard",
    tags: "Sliding Window",
    subTags: ["Queue", "Monotonic Deque"],
    description:
      "Given an integer array nums and a window size k, output the maximum element in each sliding window of size k from left to right.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n space-separated integers\n\nOutput Format:\n(n - k + 1) space-separated integers.",
    constraints: ["1 <= k <= n <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: ["Use a monotonic decreasing deque storing indices.", "Pop from front if out of window; pop from back while nums[back] <= nums[i]."],
    editorial: "Maintain a deque of candidate indices in decreasing value order. The front of the deque is always the maximum of the current window.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(k)",
    visible: [
      { input: "8 3\n1 3 -1 -3 5 3 6 7", output: "3 3 5 5 6 7", explanation: "Max of each 3-element window." },
      { input: "1 1\n1", output: "1", explanation: "Single window maximum is 1." },
    ],
    hidden: [
      { input: "5 2\n9 8 7 6 5", output: "9 8 7 6" },
      { input: "5 3\n1 2 3 4 5", output: "3 4 5" },
      { input: "4 4\n4 -2 7 1", output: "7" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    // Write your code here
    return {};
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = maxSlidingWindow(a, k);
    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i + 1 < (int)res.size() ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) res.push_back(nums[dq.front()]);
    }
    return res;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = maxSlidingWindow(a, k);
    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i + 1 < (int)res.size() ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        // Write your code here
        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] res = maxSlidingWindow(a, k);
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
    public static int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        int idx = 0;
        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res[idx++] = nums[dq.peekFirst()];
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] res = maxSlidingWindow(a, k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            if (i > 0) sb.append(" ");
            sb.append(res[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function maxSlidingWindow(nums, k) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxSlidingWindow(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
    jsSol: `const fs = require("fs");

function maxSlidingWindow(nums, k) {
  const dq = [];
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    if (head < dq.length && dq[head] <= i - k) head++;
    while (head < dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) res.push(nums[dq[head]]);
  }
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxSlidingWindow(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
  }),

  // ======================== 6. BINARY SEARCH (31-36) ========================
  buildProblem({
    problemNumber: 31,
    title: "Binary Search",
    difficulty: "easy",
    tags: "Binary Search",
    subTags: ["Array"],
    description:
      "Given an array of integers nums sorted in ascending order and an integer target, return target's 0-based index if found, otherwise -1.\n\nInput Format:\nFirst line: integers n and target\nSecond line: n sorted integers\n\nOutput Format:\n0-based index or -1.",
    constraints: ["1 <= n <= 10^5", "All integers in nums are unique."],
    hints: ["Compare mid = l + (r - l) / 2 with target.", "Halve the search interval each step."],
    editorial: "Standard iterative binary search halves the search range [l, r] until nums[mid] == target or l > r.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "6 9\n-1 0 3 5 9 12", output: "4", explanation: "9 is at index 4." },
      { input: "6 2\n-1 0 3 5 9 12", output: "-1", explanation: "2 does not exist." },
    ],
    hidden: [
      { input: "1 5\n5", output: "0" },
      { input: "1 0\n5", output: "-1" },
      { input: "5 10\n2 4 6 8 10", output: "4" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int binarySearch(vector<int>& nums, int target) {
    // Write your code here
    return -1;
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << binarySearch(a, t) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int binarySearch(vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (nums[m] == target) return m;
        if (nums[m] < target) l = m + 1;
        else r = m - 1;
    }
    return -1;
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << binarySearch(a, t) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int binarySearch(int[] nums, int target) {
        // Write your code here
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(binarySearch(a, t));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int binarySearch(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (nums[m] == target) return m;
            if (nums[m] < target) l = m + 1;
            else r = m - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(binarySearch(a, t));
    }
}`,
    jsStart: `const fs = require("fs");

function binarySearch(nums, target) {
  // Write your code here
  return -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(binarySearch(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function binarySearch(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[m] < target) l = m + 1;
    else r = m - 1;
  }
  return -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(binarySearch(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 32,
    title: "Search Insert Position",
    difficulty: "easy",
    tags: "Binary Search",
    subTags: ["Array"],
    description:
      "Given a sorted array of distinct integers and a target value, return the index if target is found. If not, return the index where it would be inserted in order.\n\nInput Format:\nFirst line: integers n and target\nSecond line: n sorted distinct integers\n\nOutput Format:\n0-based insert index.",
    constraints: ["1 <= n <= 10^4"],
    hints: ["Find the lower bound (first index where nums[idx] >= target)."],
    editorial: "Use binary search to find the smallest index with nums[m] >= target (defaulting to n if target exceeds all elements).",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "4 5\n1 3 5 6", output: "2", explanation: "5 is found at index 2." },
      { input: "4 2\n1 3 5 6", output: "1", explanation: "2 would be inserted at index 1." },
    ],
    hidden: [
      { input: "4 7\n1 3 5 6", output: "4" },
      { input: "4 0\n1 3 5 6", output: "0" },
      { input: "1 1\n1", output: "0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int searchInsert(vector<int>& nums, int target) {
    // Write your code here
    return 0;
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << searchInsert(a, t) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int searchInsert(vector<int>& nums, int target) {
    int l = 0, r = nums.size();
    while (l < r) {
        int m = l + (r - l) / 2;
        if (nums[m] < target) l = m + 1;
        else r = m;
    }
    return l;
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << searchInsert(a, t) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int searchInsert(int[] nums, int target) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(searchInsert(a, t));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int searchInsert(int[] nums, int target) {
        int l = 0, r = nums.length;
        while (l < r) {
            int m = l + (r - l) / 2;
            if (nums[m] < target) l = m + 1;
            else r = m;
        }
        return l;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(searchInsert(a, t));
    }
}`,
    jsStart: `const fs = require("fs");

function searchInsert(nums, target) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(searchInsert(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function searchInsert(nums, target) {
  let l = 0, r = nums.length;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] < target) l = m + 1;
    else r = m;
  }
  return l;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(searchInsert(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 33,
    title: "Find First and Last Position of Element",
    difficulty: "medium",
    tags: "Binary Search",
    subTags: ["Array"],
    description:
      "Given a sorted array of integers nums and a target value, find the starting and ending 0-based position of target. If not found, output -1 -1.\n\nInput Format:\nFirst line: integers n and target\nSecond line: n sorted integers\n\nOutput Format:\nTwo space-separated integers: firstIndex lastIndex.",
    constraints: ["0 <= n <= 10^5"],
    hints: ["Run binary search twice: once biasing left on equality, once biasing right on equality."],
    editorial: "Lower bound gives the first index >= target; upper bound minus one gives the last index <= target.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "6 8\n5 7 7 8 8 10", output: "3 4", explanation: "8 appears from index 3 to 4." },
      { input: "6 6\n5 7 7 8 8 10", output: "-1 -1", explanation: "6 is not in the array." },
    ],
    hidden: [
      { input: "1 5\n5", output: "0 0" },
      { input: "5 2\n2 2 2 2 2", output: "0 4" },
      { input: "4 1\n2 3 4 5", output: "-1 -1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

pair<int,int> searchRange(vector<int>& nums, int target) {
    // Write your code here
    return {-1, -1};
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto p = searchRange(a, t);
    cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

pair<int,int> searchRange(vector<int>& nums, int target) {
    auto lb = lower_bound(nums.begin(), nums.end(), target);
    if (lb == nums.end() || *lb != target) return {-1, -1};
    auto ub = upper_bound(nums.begin(), nums.end(), target);
    return {(int)(lb - nums.begin()), (int)(ub - nums.begin()) - 1};
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto p = searchRange(a, t);
    cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] searchRange(int[] nums, int target) {
        // Write your code here
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] res = searchRange(a, t);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static int bound(int[] nums, int target, boolean first) {
        int l = 0, r = nums.length - 1, ans = -1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (nums[m] == target) {
                ans = m;
                if (first) r = m - 1; else l = m + 1;
            } else if (nums[m] < target) l = m + 1;
            else r = m - 1;
        }
        return ans;
    }
    public static int[] searchRange(int[] nums, int target) {
        return new int[]{bound(nums, target, true), bound(nums, target, false)};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] res = searchRange(a, t);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    jsStart: `const fs = require("fs");

function searchRange(nums, target) {
  // Write your code here
  return [-1, -1];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(searchRange(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
    jsSol: `const fs = require("fs");

function searchRange(nums, target) {
  const find = (first) => {
    let l = 0, r = nums.length - 1, ans = -1;
    while (l <= r) {
      const m = (l + r) >> 1;
      if (nums[m] === target) {
        ans = m;
        if (first) r = m - 1; else l = m + 1;
      } else if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return ans;
  };
  return [find(true), find(false)];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(searchRange(t.slice(2, 2 + t[0]), t[1]).join(" "));`,
  }),

  buildProblem({
    problemNumber: 34,
    title: "Search in Rotated Sorted Array",
    difficulty: "medium",
    tags: "Binary Search",
    subTags: ["Array"],
    description:
      "An ascending sorted array of distinct integers was rotated at an unknown pivot. Given target, return its 0-based index or -1 if not present.\n\nInput Format:\nFirst line: integers n and target\nSecond line: n space-separated integers\n\nOutput Format:\n0-based index or -1.",
    constraints: ["1 <= n <= 5000", "All values are unique."],
    hints: ["At least one half ([l..mid] or [mid..r]) is always sorted.", "Check if target falls inside the sorted half to decide which half to discard."],
    editorial: "Modified binary search checks whether nums[l] <= nums[mid] (left sorted) or right sorted, then narrows to the half containing target.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "7 0\n4 5 6 7 0 1 2", output: "4", explanation: "0 is at index 4." },
      { input: "7 3\n4 5 6 7 0 1 2", output: "-1", explanation: "3 is not in the array." },
    ],
    hidden: [
      { input: "1 0\n1", output: "-1" },
      { input: "2 1\n3 1", output: "1" },
      { input: "5 4\n3 4 5 1 2", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int searchRotated(vector<int>& nums, int target) {
    // Write your code here
    return -1;
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << searchRotated(a, t) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int searchRotated(vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (nums[m] == target) return m;
        if (nums[l] <= nums[m]) {
            if (nums[l] <= target && target < nums[m]) r = m - 1;
            else l = m + 1;
        } else {
            if (nums[m] < target && target <= nums[r]) l = m + 1;
            else r = m - 1;
        }
    }
    return -1;
}

int main() {
    int n, t; cin >> n >> t;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << searchRotated(a, t) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int searchRotated(int[] nums, int target) {
        // Write your code here
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(searchRotated(a, t));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int searchRotated(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (nums[m] == target) return m;
            if (nums[l] <= nums[m]) {
                if (nums[l] <= target && target < nums[m]) r = m - 1;
                else l = m + 1;
            } else {
                if (nums[m] < target && target <= nums[r]) l = m + 1;
                else r = m - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(searchRotated(a, t));
    }
}`,
    jsStart: `const fs = require("fs");

function searchRotated(nums, target) {
  // Write your code here
  return -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(searchRotated(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function searchRotated(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[l] <= nums[m]) {
      if (nums[l] <= target && target < nums[m]) r = m - 1;
      else l = m + 1;
    } else {
      if (nums[m] < target && target <= nums[r]) l = m + 1;
      else r = m - 1;
    }
  }
  return -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(searchRotated(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 35,
    title: "Find Minimum in Rotated Sorted Array",
    difficulty: "medium",
    tags: "Binary Search",
    subTags: ["Array"],
    description:
      "Given a rotated sorted array of unique elements, find the minimum element in O(log n) time.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\nMinimum integer.",
    constraints: ["1 <= n <= 5000"],
    hints: ["Compare nums[mid] with nums[right].", "If nums[mid] > nums[right], the minimum must be strictly to the right of mid."],
    editorial: "Binary search comparing nums[mid] against nums[right]: if nums[mid] > nums[right], l = mid + 1; else r = mid.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5\n3 4 5 1 2", output: "1", explanation: "Original array [1,2,3,4,5] rotated 3 times." },
      { input: "7\n4 5 6 7 0 1 2", output: "0", explanation: "Minimum is 0." },
    ],
    hidden: [
      { input: "4\n11 13 15 17", output: "11" },
      { input: "1\n9", output: "9" },
      { input: "2\n2 1", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int findMin(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << findMin(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int findMin(vector<int>& nums) {
    int l = 0, r = (int)nums.size() - 1;
    while (l < r) {
        int m = l + (r - l) / 2;
        if (nums[m] > nums[r]) l = m + 1;
        else r = m;
    }
    return nums[l];
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << findMin(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int findMin(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(findMin(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int findMin(int[] nums) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int m = l + (r - l) / 2;
            if (nums[m] > nums[r]) l = m + 1;
            else r = m;
        }
        return nums[l];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(findMin(a));
    }
}`,
    jsStart: `const fs = require("fs");

function findMin(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(findMin(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function findMin(nums) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] > nums[r]) l = m + 1;
    else r = m;
  }
  return nums[l];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(findMin(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 36,
    title: "Koko Eating Bananas",
    difficulty: "medium",
    tags: "Binary Search",
    subTags: ["Binary Search on Answer"],
    description:
      "There are n piles of bananas. Koko eats at speed k bananas/hour (taking ceil(p / k) hours for pile p). Find the minimum integer speed k so she can finish all piles within h hours.\n\nInput Format:\nFirst line: integers n and h\nSecond line: n positive integers (pile sizes)\n\nOutput Format:\nMinimum integer speed k.",
    constraints: ["1 <= n <= 10^4", "n <= h <= 10^9", "1 <= piles[i] <= 10^9"],
    hints: ["The predicate canFinish(k) is monotonic in k.", "Binary search k in [1, max(piles)]."],
    editorial: "Binary search on answer k between 1 and max(piles). For each candidate k, compute total hours = sum(ceil(p / k)) and check if hours <= h.",
    timeComplexity: "O(n log M)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "4 8\n3 6 7 11", output: "4", explanation: "At speed 4: 1+2+2+3 = 8 hours." },
      { input: "5 5\n30 11 23 4 20", output: "30", explanation: "With h == n, speed must equal max pile 30." },
    ],
    hidden: [
      { input: "5 6\n30 11 23 4 20", output: "23" },
      { input: "1 10\n25", output: "3" },
      { input: "3 100\n1 1 1", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int minEatingSpeed(vector<int>& piles, long long h) {
    // Write your code here
    return 1;
}

int main() {
    int n; long long h; cin >> n >> h;
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    cout << minEatingSpeed(p, h) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int minEatingSpeed(vector<int>& piles, long long h) {
    int l = 1, r = *max_element(piles.begin(), piles.end());
    while (l < r) {
        int m = l + (r - l) / 2;
        long long hrs = 0;
        for (int p : piles) hrs += (p + m - 1) / m;
        if (hrs <= h) r = m;
        else l = m + 1;
    }
    return l;
}

int main() {
    int n; long long h; cin >> n >> h;
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    cout << minEatingSpeed(p, h) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int minEatingSpeed(int[] piles, long h) {
        // Write your code here
        return 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); long h = sc.nextLong();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = sc.nextInt();
        System.out.println(minEatingSpeed(p, h));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int minEatingSpeed(int[] piles, long h) {
        int l = 1, r = 0;
        for (int p : piles) r = Math.max(r, p);
        while (l < r) {
            int m = l + (r - l) / 2;
            long hrs = 0;
            for (int p : piles) hrs += (p + m - 1L) / m;
            if (hrs <= h) r = m;
            else l = m + 1;
        }
        return l;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); long h = sc.nextLong();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = sc.nextInt();
        System.out.println(minEatingSpeed(p, h));
    }
}`,
    jsStart: `const fs = require("fs");

function minEatingSpeed(piles, h) {
  // Write your code here
  return 1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(minEatingSpeed(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function minEatingSpeed(piles, h) {
  let l = 1, r = Math.max(...piles);
  while (l < r) {
    const m = Math.floor((l + r) / 2);
    let hrs = 0;
    for (const p of piles) hrs += Math.ceil(p / m);
    if (hrs <= h) r = m;
    else l = m + 1;
  }
  return l;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(minEatingSpeed(t.slice(2, 2 + t[0]), t[1]));`,
  }),
];

module.exports = batch2;
