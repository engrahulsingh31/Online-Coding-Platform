const { buildProblem } = require("../problemBuilder");

const batch6 = [
  // ======================== 16. BIT MANIPULATION (91-96) ========================
  buildProblem({
    problemNumber: 91,
    title: "Single Number",
    difficulty: "easy",
    tags: "Bit Manipulation",
    subTags: ["XOR"],
    description:
      "Given a non-empty array of integers nums where every element appears twice except for one, find that single one in O(1) space.\n\nInput Format:\nFirst line: integer n\nSecond line: n integers\n\nOutput Format:\nThe single integer.",
    constraints: ["1 <= n <= 3 * 10^4"],
    hints: ["a ^ a = 0 and a ^ 0 = a."],
    editorial: "XORing all elements together cancels every duplicate pair and leaves the unique element.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "3\n2 2 1", output: "1", explanation: "2 ^ 2 ^ 1 = 1." },
      { input: "5\n4 1 2 1 2", output: "4", explanation: "Only 4 appears once." },
    ],
    hidden: [
      { input: "1\n99", output: "99" },
      { input: "5\n-3 -3 7 0 0", output: "7" },
      { input: "3\n100 -5 100", output: "-5" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int singleNumber(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << singleNumber(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int singleNumber(vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << singleNumber(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int singleNumber(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(singleNumber(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int singleNumber(int[] nums) {
        int ans = 0;
        for (int x : nums) ans ^= x;
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(singleNumber(a));
    }
}`,
    jsStart: `const fs = require("fs");

function singleNumber(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(singleNumber(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function singleNumber(nums) {
  return nums.reduce((a, b) => a ^ b, 0);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(singleNumber(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 92,
    title: "Number of 1 Bits",
    difficulty: "easy",
    tags: "Bit Manipulation",
    subTags: ["Binary"],
    description:
      "Given a non-negative integer n, return the number of '1' bits (Hamming weight) in its binary representation.\n\nInput Format:\nSingle integer n.\n\nOutput Format:\nSingle integer count of set bits.",
    constraints: ["0 <= n <= 2^31 - 1"],
    hints: ["n & (n - 1) clears the lowest set bit of n."],
    editorial: "Kernighan's bit trick repeatedly applies n &= (n - 1) and counts iterations until n == 0.",
    timeComplexity: "O(k) where k = set bits",
    spaceComplexity: "O(1)",
    visible: [
      { input: "11", output: "3", explanation: "11 in binary is 1011, which has 3 ones." },
      { input: "128", output: "1", explanation: "128 is 10000000, one set bit." },
    ],
    hidden: [
      { input: "0", output: "0" },
      { input: "255", output: "8" },
      { input: "2147483645", output: "30" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int hammingWeight(uint32_t n) {
    // Write your code here
    return 0;
}

int main() {
    uint32_t n; cin >> n;
    cout << hammingWeight(n) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int hammingWeight(uint32_t n) {
    int cnt = 0;
    while (n) { n &= (n - 1); cnt++; }
    return cnt;
}

int main() {
    uint32_t n; cin >> n;
    cout << hammingWeight(n) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int hammingWeight(int n) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(hammingWeight(sc.nextInt()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int hammingWeight(int n) {
        int cnt = 0;
        while (n != 0) { n &= (n - 1); cnt++; }
        return cnt;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(hammingWeight(sc.nextInt()));
    }
}`,
    jsStart: `const fs = require("fs");

function hammingWeight(n) {
  // Write your code here
  return 0;
}

console.log(hammingWeight(Number(fs.readFileSync(0, "utf8").trim())));`,
    jsSol: `const fs = require("fs");

function hammingWeight(n) {
  let cnt = 0;
  while (n) { n &= (n - 1); cnt++; }
  return cnt;
}

console.log(hammingWeight(Number(fs.readFileSync(0, "utf8").trim())));`,
  }),

  buildProblem({
    problemNumber: 93,
    title: "Counting Bits",
    difficulty: "easy",
    tags: "Bit Manipulation",
    subTags: ["Dynamic Programming"],
    description:
      "Given an integer n, return an array ans of length n + 1 such that ans[i] is the number of 1s in the binary representation of i.\n\nInput Format:\nSingle integer n.\n\nOutput Format:\nn + 1 space-separated integers.",
    constraints: ["0 <= n <= 10^5"],
    hints: ["ans[i] = ans[i >> 1] + (i & 1)."],
    editorial: "Each integer i shares all bits except its least significant bit with i >> 1, giving an O(n) DP.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "2", output: "0 1 1", explanation: "0->0, 1->1, 2->1." },
      { input: "5", output: "0 1 1 2 1 2", explanation: "Bit counts for 0..5." },
    ],
    hidden: [
      { input: "0", output: "0" },
      { input: "1", output: "0 1" },
      { input: "8", output: "0 1 1 2 1 2 2 3 1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> countBits(int n) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    auto res = countBits(n);
    for (int i = 0; i <= n; i++) cout << res[i] << (i < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> countBits(int n) {
    vector<int> ans(n + 1, 0);
    for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);
    return ans;
}

int main() {
    int n; cin >> n;
    auto res = countBits(n);
    for (int i = 0; i <= n; i++) cout << res[i] << (i < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] countBits(int n) {
        // Write your code here
        return new int[n + 1];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] res = countBits(n);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i <= n; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] countBits(int n) {
        int[] ans = new int[n + 1];
        for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] res = countBits(n);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i <= n; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function countBits(n) {
  // Write your code here
  return [];
}

console.log(countBits(Number(fs.readFileSync(0, "utf8").trim())).join(" "));`,
    jsSol: `const fs = require("fs");

function countBits(n) {
  const ans = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);
  return ans;
}

console.log(countBits(Number(fs.readFileSync(0, "utf8").trim())).join(" "));`,
  }),

  buildProblem({
    problemNumber: 94,
    title: "Power of Two",
    difficulty: "easy",
    tags: "Bit Manipulation",
    subTags: ["Math"],
    description:
      "Given an integer n, return true if it is a power of two (n == 2^x for some integer x >= 0), otherwise false.\n\nInput Format:\nSingle integer n.\n\nOutput Format:\ntrue or false",
    constraints: ["-2^31 <= n <= 2^31 - 1"],
    hints: ["A positive power of two has exactly one set bit, so n > 0 && (n & (n - 1)) == 0."],
    editorial: "Check n > 0 && (n & (n - 1)) == 0 in O(1) bit operations.",
    timeComplexity: "O(1)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "16", output: "true", explanation: "2^4 = 16." },
      { input: "3", output: "false", explanation: "3 is not a power of 2." },
    ],
    hidden: [
      { input: "1", output: "true" },
      { input: "0", output: "false" },
      { input: "-16", output: "false" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool isPowerOfTwo(long long n) {
    // Write your code here
    return false;
}

int main() {
    long long n; cin >> n;
    cout << (isPowerOfTwo(n) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool isPowerOfTwo(long long n) {
    return n > 0 && (n & (n - 1)) == 0;
}

int main() {
    long long n; cin >> n;
    cout << (isPowerOfTwo(n) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean isPowerOfTwo(long n) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isPowerOfTwo(sc.nextLong()) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean isPowerOfTwo(long n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isPowerOfTwo(sc.nextLong()) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function isPowerOfTwo(n) {
  // Write your code here
  return false;
}

console.log(isPowerOfTwo(Number(fs.readFileSync(0, "utf8").trim())) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

console.log(isPowerOfTwo(Number(fs.readFileSync(0, "utf8").trim())) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 95,
    title: "Missing Number",
    difficulty: "easy",
    tags: "Bit Manipulation",
    subTags: ["Array", "Math"],
    description:
      "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.\n\nInput Format:\nFirst line: integer n\nSecond line: n distinct integers from [0, n]\n\nOutput Format:\nThe missing integer.",
    constraints: ["1 <= n <= 10^4"],
    hints: ["XOR all indices 0..n with all array elements."],
    editorial: "Initialize ans = n and XOR with i ^ nums[i] for all 0 <= i < n.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "3\n3 0 1", output: "2", explanation: "Range is [0,3]; 2 is missing." },
      { input: "2\n0 1", output: "2", explanation: "Range is [0,2]; 2 is missing." },
    ],
    hidden: [
      { input: "9\n9 6 4 2 3 5 7 0 1", output: "8" },
      { input: "1\n0", output: "1" },
      { input: "1\n1", output: "0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int missingNumber(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << missingNumber(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int missingNumber(vector<int>& nums) {
    int n = nums.size(), ans = n;
    for (int i = 0; i < n; i++) ans ^= i ^ nums[i];
    return ans;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << missingNumber(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int missingNumber(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(missingNumber(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int missingNumber(int[] nums) {
        int n = nums.length, ans = n;
        for (int i = 0; i < n; i++) ans ^= i ^ nums[i];
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(missingNumber(a));
    }
}`,
    jsStart: `const fs = require("fs");

function missingNumber(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(missingNumber(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function missingNumber(nums) {
  let ans = nums.length;
  for (let i = 0; i < nums.length; i++) ans ^= i ^ nums[i];
  return ans;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(missingNumber(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 96,
    title: "Sum of Two Integers Without +",
    difficulty: "medium",
    tags: "Bit Manipulation",
    subTags: ["Binary"],
    description:
      "Given two integers a and b, return their sum without using the + or - operators.\n\nInput Format:\nTwo space-separated integers a b.\n\nOutput Format:\nSingle integer sum.",
    constraints: ["-1000 <= a, b <= 1000"],
    hints: ["a ^ b computes sum without carries; (a & b) << 1 computes the carries."],
    editorial: "Repeat a = a ^ b and b = carry until b == 0 using 32-bit two's-complement arithmetic.",
    timeComplexity: "O(1)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "1 2", output: "3", explanation: "1 + 2 = 3 using bitwise carry addition." },
      { input: "-2 3", output: "1", explanation: "-2 + 3 = 1." },
    ],
    hidden: [
      { input: "0 0", output: "0" },
      { input: "-5 -7", output: "-12" },
      { input: "999 -999", output: "0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int getSum(int a, int b) {
    // Write your code here
    return 0;
}

int main() {
    int a, b; cin >> a >> b;
    cout << getSum(a, b) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int getSum(int a, int b) {
    while (b != 0) {
        unsigned int carry = (unsigned int)(a & b) << 1;
        a = a ^ b;
        b = (int)carry;
    }
    return a;
}

int main() {
    int a, b; cin >> a >> b;
    cout << getSum(a, b) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int getSum(int a, int b) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(getSum(sc.nextInt(), sc.nextInt()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int getSum(int a, int b) {
        while (b != 0) {
            int carry = (a & b) << 1;
            a = a ^ b;
            b = carry;
        }
        return a;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(getSum(sc.nextInt(), sc.nextInt()));
    }
}`,
    jsStart: `const fs = require("fs");

function getSum(a, b) {
  // Write your code here
  return 0;
}

const [a, b] = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(getSum(a, b));`,
    jsSol: `const fs = require("fs");

function getSum(a, b) {
  while (b !== 0) {
    const carry = (a & b) << 1;
    a = a ^ b;
    b = carry;
  }
  return a;
}

const [a, b] = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(getSum(a, b));`,
  }),

  // ======================== 17. MATH (97-102) ========================
  buildProblem({
    problemNumber: 97,
    title: "Palindrome Number",
    difficulty: "easy",
    tags: "Math",
    subTags: ["Number Theory"],
    description:
      "Given an integer x, return true if x is a palindrome integer (reads the same backward as forward), and false otherwise. Negative numbers are not palindromes.\n\nInput Format:\nSingle integer x.\n\nOutput Format:\ntrue or false",
    constraints: ["-2^31 <= x <= 2^31 - 1"],
    hints: ["Reverse only the second half of the digits to avoid integer overflow."],
    editorial: "Negative numbers and positive multiples of 10 are false. Reverse half the digits while x > rev and check x == rev || x == rev / 10.",
    timeComplexity: "O(log10 n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "121", output: "true", explanation: "121 reads as 121 backwards." },
      { input: "-121", output: "false", explanation: "Negative sign makes it -121 != 121-." },
    ],
    hidden: [
      { input: "10", output: "false" },
      { input: "0", output: "true" },
      { input: "1234321", output: "true" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool isPalindromeNum(long long x) {
    // Write your code here
    return false;
}

int main() {
    long long x; cin >> x;
    cout << (isPalindromeNum(x) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool isPalindromeNum(long long x) {
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;
    long long rev = 0;
    while (x > rev) {
        rev = rev * 10 + x % 10;
        x /= 10;
    }
    return x == rev || x == rev / 10;
}

int main() {
    long long x; cin >> x;
    cout << (isPalindromeNum(x) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean isPalindromeNum(long x) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isPalindromeNum(sc.nextLong()) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean isPalindromeNum(long x) {
        if (x < 0 || (x % 10 == 0 && x != 0)) return false;
        long rev = 0;
        while (x > rev) {
            rev = rev * 10 + x % 10;
            x /= 10;
        }
        return x == rev || x == rev / 10;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isPalindromeNum(sc.nextLong()) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function isPalindromeNum(x) {
  // Write your code here
  return false;
}

console.log(isPalindromeNum(Number(fs.readFileSync(0, "utf8").trim())) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function isPalindromeNum(x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let rev = 0;
  while (x > rev) {
    rev = rev * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  return x === rev || x === Math.floor(rev / 10);
}

console.log(isPalindromeNum(Number(fs.readFileSync(0, "utf8").trim())) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 98,
    title: "Reverse Integer",
    difficulty: "medium",
    tags: "Math",
    subTags: ["Overflow Check"],
    description:
      "Given a signed 32-bit integer x, return x with its digits reversed. If reversing causes the value to go outside the signed 32-bit integer range [-2^31, 2^31 - 1], return 0.\n\nInput Format:\nSingle integer x.\n\nOutput Format:\nReversed 32-bit integer or 0.",
    constraints: ["-2^31 <= x <= 2^31 - 1"],
    hints: ["Check before multiplying by 10 whether rev > INT_MAX / 10 or rev < INT_MIN / 10."],
    editorial: "Extract digits with % 10 and guard against 32-bit overflow before accumulating rev = rev * 10 + digit.",
    timeComplexity: "O(log10 n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "123", output: "321", explanation: "Reversed digits give 321." },
      { input: "-120", output: "-21", explanation: "Leading zero dropped, sign preserved." },
    ],
    hidden: [
      { input: "1534236469", output: "0" },
      { input: "0", output: "0" },
      { input: "-2147483648", output: "0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int reverseInt(int x) {
    // Write your code here
    return 0;
}

int main() {
    int x; cin >> x;
    cout << reverseInt(x) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int reverseInt(int x) {
    int rev = 0;
    while (x != 0) {
        int d = x % 10;
        x /= 10;
        if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && d > 7)) return 0;
        if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && d < -8)) return 0;
        rev = rev * 10 + d;
    }
    return rev;
}

int main() {
    int x; cin >> x;
    cout << reverseInt(x) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int reverseInt(int x) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(reverseInt(sc.nextInt()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int reverseInt(int x) {
        int rev = 0;
        while (x != 0) {
            int d = x % 10;
            x /= 10;
            if (rev > Integer.MAX_VALUE / 10 || (rev == Integer.MAX_VALUE / 10 && d > 7)) return 0;
            if (rev < Integer.MIN_VALUE / 10 || (rev == Integer.MIN_VALUE / 10 && d < -8)) return 0;
            rev = rev * 10 + d;
        }
        return rev;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(reverseInt(sc.nextInt()));
    }
}`,
    jsStart: `const fs = require("fs");

function reverseInt(x) {
  // Write your code here
  return 0;
}

console.log(reverseInt(Number(fs.readFileSync(0, "utf8").trim())));`,
    jsSol: `const fs = require("fs");

function reverseInt(x) {
  const INT_MAX = 2147483647, INT_MIN = -2147483648;
  let rev = 0;
  while (x !== 0) {
    const d = x % 10;
    x = Math.trunc(x / 10);
    rev = rev * 10 + d;
    if (rev > INT_MAX || rev < INT_MIN) return 0;
  }
  return rev === 0 ? 0 : rev;
}

console.log(reverseInt(Number(fs.readFileSync(0, "utf8").trim())));`,
  }),

  buildProblem({
    problemNumber: 99,
    title: "Count Primes (Sieve of Eratosthenes)",
    difficulty: "medium",
    tags: "Math",
    subTags: ["Sieve", "Number Theory"],
    description:
      "Given an integer n, return the number of prime numbers strictly less than n.\n\nInput Format:\nSingle integer n.\n\nOutput Format:\nCount of primes < n.",
    constraints: ["0 <= n <= 10^6"],
    hints: ["Use Sieve of Eratosthenes: mark multiples of each prime p starting from p * p."],
    editorial: "Sieve of Eratosthenes marks composite numbers in O(n log log n) time using a boolean array.",
    timeComplexity: "O(n log log n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "10", output: "4", explanation: "Primes < 10 are 2, 3, 5, 7." },
      { input: "0", output: "0", explanation: "No primes less than 0." },
    ],
    hidden: [
      { input: "1", output: "0" },
      { input: "2", output: "0" },
      { input: "100", output: "25" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int countPrimes(int n) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    cout << countPrimes(n) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int countPrimes(int n) {
    if (n <= 2) return 0;
    vector<bool> isPrime(n, true);
    isPrime[0] = isPrime[1] = false;
    for (int i = 2; 1LL * i * i < n; i++) {
        if (isPrime[i]) {
            for (int j = i * i; j < n; j += i) isPrime[j] = false;
        }
    }
    return count(isPrime.begin(), isPrime.end(), true);
}

int main() {
    int n; cin >> n;
    cout << countPrimes(n) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int countPrimes(int n) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(countPrimes(sc.nextInt()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int countPrimes(int n) {
        if (n <= 2) return 0;
        boolean[] comp = new boolean[n];
        for (int i = 2; (long) i * i < n; i++) {
            if (!comp[i]) {
                for (int j = i * i; j < n; j += i) comp[j] = true;
            }
        }
        int cnt = 0;
        for (int i = 2; i < n; i++) if (!comp[i]) cnt++;
        return cnt;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(countPrimes(sc.nextInt()));
    }
}`,
    jsStart: `const fs = require("fs");

function countPrimes(n) {
  // Write your code here
  return 0;
}

console.log(countPrimes(Number(fs.readFileSync(0, "utf8").trim())));`,
    jsSol: `const fs = require("fs");

function countPrimes(n) {
  if (n <= 2) return 0;
  const comp = new Uint8Array(n);
  for (let i = 2; i * i < n; i++) {
    if (!comp[i]) for (let j = i * i; j < n; j += i) comp[j] = 1;
  }
  let cnt = 0;
  for (let i = 2; i < n; i++) if (!comp[i]) cnt++;
  return cnt;
}

console.log(countPrimes(Number(fs.readFileSync(0, "utf8").trim())));`,
  }),

  buildProblem({
    problemNumber: 100,
    title: "Modular Exponentiation (x^n mod m)",
    difficulty: "medium",
    tags: "Math",
    subTags: ["Binary Exponentiation"],
    description:
      "Given non-negative integers x, n, and positive integer mod, compute (x^n) % mod efficiently using binary exponentiation.\n\nInput Format:\nThree space-separated integers: x n mod.\n\nOutput Format:\nSingle integer (x^n) % mod.",
    constraints: ["0 <= x <= 10^9", "0 <= n <= 10^15", "1 <= mod <= 10^9"],
    hints: ["Square the base and halve the exponent each step."],
    editorial: "Binary exponentiation computes x^n mod m in O(log n) multiplications by decomposing n in binary.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "2 10 1000", output: "24", explanation: "2^10 = 1024; 1024 % 1000 = 24." },
      { input: "5 0 7", output: "1", explanation: "5^0 % 7 = 1." },
    ],
    hidden: [
      { input: "3 13 1000000007", output: "1594323" },
      { input: "2 50 1000000007", output: "898961331" },
      { input: "10 5 1", output: "0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long modPow(long long x, long long n, long long mod) {
    // Write your code here
    return 0;
}

int main() {
    long long x, n, mod; cin >> x >> n >> mod;
    cout << modPow(x, n, mod) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long modPow(long long x, long long n, long long mod) {
    long long res = 1 % mod;
    x %= mod;
    while (n > 0) {
        if (n & 1) res = (res * x) % mod;
        x = (x * x) % mod;
        n >>= 1;
    }
    return res;
}

int main() {
    long long x, n, mod; cin >> x >> n >> mod;
    cout << modPow(x, n, mod) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long modPow(long x, long n, long mod) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(modPow(sc.nextLong(), sc.nextLong(), sc.nextLong()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long modPow(long x, long n, long mod) {
        long res = 1 % mod;
        x %= mod;
        while (n > 0) {
            if ((n & 1L) == 1L) res = (res * x) % mod;
            x = (x * x) % mod;
            n >>= 1;
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(modPow(sc.nextLong(), sc.nextLong(), sc.nextLong()));
    }
}`,
    jsStart: `const fs = require("fs");

function modPow(x, n, mod) {
  // Write your code here
  return 0n;
}

const [x, n, mod] = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(BigInt);
console.log(modPow(x, n, mod).toString());`,
    jsSol: `const fs = require("fs");

function modPow(x, n, mod) {
  let res = 1n % mod;
  x %= mod;
  while (n > 0n) {
    if (n & 1n) res = (res * x) % mod;
    x = (x * x) % mod;
    n >>= 1n;
  }
  return res;
}

const [x, n, mod] = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(BigInt);
console.log(modPow(x, n, mod).toString());`,
  }),

  buildProblem({
    problemNumber: 101,
    title: "GCD of Array",
    difficulty: "easy",
    tags: "Math",
    subTags: ["Euclidean Algorithm"],
    description:
      "Given an integer array nums, find the Greatest Common Divisor (GCD) of the smallest and largest numbers in nums.\n\nInput Format:\nFirst line: integer n\nSecond line: n positive integers\n\nOutput Format:\nSingle integer GCD(min(nums), max(nums)).",
    constraints: ["2 <= n <= 10^4", "1 <= nums[i] <= 10^9"],
    hints: ["Find min and max, then apply Euclid's algorithm gcd(a, b) = gcd(b, a % b)."],
    editorial: "Scan once to find min and max, then run Euclidean GCD in O(log(min)).",
    timeComplexity: "O(n + log M)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5\n2 5 6 9 10", output: "2", explanation: "min=2, max=10, gcd(2,10)=2." },
      { input: "4\n7 5 6 8", output: "1", explanation: "min=5, max=8, gcd(5,8)=1." },
    ],
    hidden: [
      { input: "2\n3 3", output: "3" },
      { input: "4\n12 18 24 36", output: "12" },
      { input: "3\n15 20 25", output: "5" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int findGCD(vector<int>& nums) {
    // Write your code here
    return 1;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << findGCD(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int findGCD(vector<int>& nums) {
    int mn = *min_element(nums.begin(), nums.end());
    int mx = *max_element(nums.begin(), nums.end());
    while (mx != 0) { int t = mn % mx; mn = mx; mx = t; }
    return mn;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << findGCD(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int findGCD(int[] nums) {
        // Write your code here
        return 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(findGCD(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }
    public static int findGCD(int[] nums) {
        int mn = nums[0], mx = nums[0];
        for (int x : nums) { mn = Math.min(mn, x); mx = Math.max(mx, x); }
        return gcd(mn, mx);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(findGCD(a));
    }
}`,
    jsStart: `const fs = require("fs");

function findGCD(nums) {
  // Write your code here
  return 1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(findGCD(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function findGCD(nums) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  return gcd(Math.min(...nums), Math.max(...nums));
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(findGCD(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 102,
    title: "Factorial Trailing Zeroes",
    difficulty: "medium",
    tags: "Math",
    subTags: ["Number Theory"],
    description:
      "Given an integer n, return the number of trailing zeroes in n! (n factorial).\n\nInput Format:\nSingle integer n.\n\nOutput Format:\nSingle integer trailing zero count.",
    constraints: ["0 <= n <= 10^9"],
    hints: ["Trailing zeroes come from factors of 10 = 2 * 5; factors of 5 are always the limiting factor."],
    editorial: "Sum floor(n / 5) + floor(n / 25) + floor(n / 125) + ... in O(log5 n) time.",
    timeComplexity: "O(log5 n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5", output: "1", explanation: "5! = 120 has 1 trailing zero." },
      { input: "25", output: "6", explanation: "25/5 + 25/25 = 5 + 1 = 6." },
    ],
    hidden: [
      { input: "0", output: "0" },
      { input: "3", output: "0" },
      { input: "100", output: "24" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long trailingZeroes(long long n) {
    // Write your code here
    return 0;
}

int main() {
    long long n; cin >> n;
    cout << trailingZeroes(n) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long trailingZeroes(long long n) {
    long long cnt = 0;
    while (n >= 5) { n /= 5; cnt += n; }
    return cnt;
}

int main() {
    long long n; cin >> n;
    cout << trailingZeroes(n) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long trailingZeroes(long n) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(trailingZeroes(sc.nextLong()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long trailingZeroes(long n) {
        long cnt = 0;
        while (n >= 5) { n /= 5; cnt += n; }
        return cnt;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(trailingZeroes(sc.nextLong()));
    }
}`,
    jsStart: `const fs = require("fs");

function trailingZeroes(n) {
  // Write your code here
  return 0;
}

console.log(trailingZeroes(Number(fs.readFileSync(0, "utf8").trim())));`,
    jsSol: `const fs = require("fs");

function trailingZeroes(n) {
  let cnt = 0;
  while (n >= 5) { n = Math.floor(n / 5); cnt += n; }
  return cnt;
}

console.log(trailingZeroes(Number(fs.readFileSync(0, "utf8").trim())));`,
  }),

  // ======================== 18. TRIE (103-108) ========================
  buildProblem({
    problemNumber: 103,
    title: "Trie Insert and Search",
    difficulty: "medium",
    tags: "Trie",
    subTags: ["Design", "String"],
    description:
      "Implement a Trie supporting q operations: 'insert word', 'search word' (exact match: true/false), and 'startsWith prefix' (prefix match: true/false).\n\nInput Format:\nFirst line: integer q\nNext q lines: operation and lowercase string\n\nOutput Format:\ntrue or false for each search and startsWith query.",
    constraints: ["1 <= q <= 10^4", "1 <= word.length <= 200"],
    hints: ["Each Trie node holds an array of 26 children and an isEnd boolean."],
    editorial: "Build a 26-way prefix tree; insert marks isEnd at the terminal node, search checks path existence and isEnd, and startsWith checks path existence.",
    timeComplexity: "O(L) per query",
    spaceComplexity: "O(total chars)",
    visible: [
      { input: "5\ninsert apple\nsearch apple\nsearch app\nstartsWith app\ninsert app", output: "true\nfalse\ntrue", explanation: "'apple' is inserted; 'app' is only a prefix until inserted." },
      { input: "3\ninsert hello\nstartsWith hel\nsearch hell", output: "true\nfalse", explanation: "'hel' is a prefix, 'hell' is not a full inserted word." },
    ],
    hidden: [
      { input: "2\nsearch a\nstartsWith a", output: "false\nfalse" },
      { input: "4\ninsert cat\ninsert car\nsearch car\nstartsWith ca", output: "true\ntrue" },
      { input: "4\ninsert ab\ninsert abc\nsearch ab\nsearch abc", output: "true\ntrue" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int q; cin >> q;
    // Implement Trie and process operations
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

struct TrieNode {
    int ch[26];
    bool end = false;
    TrieNode() { fill(ch, ch + 26, -1); }
};

int main() {
    int q; cin >> q;
    vector<TrieNode> nodes(1);
    auto insert = [&](const string& s) {
        int u = 0;
        for (char c : s) {
            int k = c - 'a';
            if (nodes[u].ch[k] == -1) { nodes[u].ch[k] = nodes.size(); nodes.emplace_back(); }
            u = nodes[u].ch[k];
        }
        nodes[u].end = true;
    };
    auto findNode = [&](const string& s) {
        int u = 0;
        for (char c : s) {
            int k = c - 'a';
            if (nodes[u].ch[k] == -1) return -1;
            u = nodes[u].ch[k];
        }
        return u;
    };
    while (q--) {
        string op, w; cin >> op >> w;
        if (op == "insert") insert(w);
        else if (op == "search") { int u = findNode(w); cout << (u != -1 && nodes[u].end ? "true" : "false") << "\\n"; }
        else if (op == "startsWith") { int u = findNode(w); cout << (u != -1 ? "true" : "false") << "\\n"; }
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        // Implement Trie and process operations
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class Node { Node[] ch = new Node[26]; boolean end; }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        Node root = new Node();
        StringBuilder sb = new StringBuilder();
        while (q-- > 0) {
            String op = sc.next(), w = sc.next();
            if (op.equals("insert")) {
                Node u = root;
                for (char c : w.toCharArray()) {
                    if (u.ch[c - 'a'] == null) u.ch[c - 'a'] = new Node();
                    u = u.ch[c - 'a'];
                }
                u.end = true;
            } else {
                Node u = root; boolean ok = true;
                for (char c : w.toCharArray()) {
                    if (u.ch[c - 'a'] == null) { ok = false; break; }
                    u = u.ch[c - 'a'];
                }
                boolean ans = op.equals("search") ? (ok && u.end) : ok;
                sb.append(ans ? "true" : "false").append("\\n");
            }
        }
        System.out.print(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const q = Number(lines[0]);
// Implement Trie and process operations`,
    jsSol: `const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const q = Number(lines[0]);
const root = { ch: {}, end: false }, out = [];
for (let i = 1; i <= q; i++) {
  const [op, w] = lines[i].trim().split(/\\s+/);
  if (op === "insert") {
    let u = root;
    for (const c of w) { if (!u.ch[c]) u.ch[c] = { ch: {}, end: false }; u = u.ch[c]; }
    u.end = true;
  } else {
    let u = root, ok = true;
    for (const c of w) { if (!u.ch[c]) { ok = false; break; } u = u.ch[c]; }
    out.push(op === "search" ? (ok && u.end ? "true" : "false") : (ok ? "true" : "false"));
  }
}
console.log(out.join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 104,
    title: "Longest Word With All Prefixes",
    difficulty: "medium",
    tags: "Trie",
    subTags: ["String"],
    description:
      "Given n lowercase strings, find the longest word such that every non-empty prefix of the word is also present in the array. If there is a tie, return the lexicographically smallest word. If none exists, output NONE.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated strings\n\nOutput Format:\nThe winning word or NONE.",
    constraints: ["1 <= n <= 10^4"],
    hints: ["Insert all words into a Trie, then check/DFS only through nodes with isEnd == true."],
    editorial: "Insert all words into a Trie, then run DFS from root visiting children a..z only when child.isEnd is true, tracking the longest (tie-break smallest) string.",
    timeComplexity: "O(sum of lengths)",
    spaceComplexity: "O(sum of lengths)",
    visible: [
      { input: "5\nn ni nin ninj ninja", output: "ninja", explanation: "All prefixes n, ni, nin, ninj, ninja exist." },
      { input: "7\na banana app appl ap apply apple", output: "apple", explanation: "Both 'apple' and 'apply' have all prefixes; 'apple' is smaller." },
    ],
    hidden: [
      { input: "3\nab bc cd", output: "NONE" },
      { input: "2\nb a", output: "a" },
      { input: "4\nc ca cat cats", output: "cats" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

string longestCompleteString(vector<string>& words) {
    // Write your code here
    return "NONE";
}

int main() {
    int n; cin >> n;
    vector<string> w(n);
    for (int i = 0; i < n; i++) cin >> w[i];
    cout << longestCompleteString(w) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    int ch[26]; bool end = false;
    Node() { fill(ch, ch + 26, -1); }
};

string longestCompleteString(vector<string>& words) {
    vector<Node> nodes(1);
    for (auto &w : words) {
        int u = 0;
        for (char c : w) {
            int k = c - 'a';
            if (nodes[u].ch[k] == -1) { nodes[u].ch[k] = nodes.size(); nodes.emplace_back(); }
            u = nodes[u].ch[k];
        }
        nodes[u].end = true;
    }
    string best = "", cur = "";
    function<void(int)> dfs = [&](int u) {
        if (cur.size() > best.size()) best = cur;
        for (int k = 0; k < 26; k++) {
            int nxt = nodes[u].ch[k];
            if (nxt != -1 && nodes[nxt].end) {
                cur.push_back('a' + k);
                dfs(nxt);
                cur.pop_back();
            }
        }
    };
    dfs(0);
    return best.empty() ? "NONE" : best;
}

int main() {
    int n; cin >> n;
    vector<string> w(n);
    for (int i = 0; i < n; i++) cin >> w[i];
    cout << longestCompleteString(w) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static String longestCompleteString(String[] words) {
        // Write your code here
        return "NONE";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] w = new String[n];
        for (int i = 0; i < n; i++) w[i] = sc.next();
        System.out.println(longestCompleteString(w));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class Node { Node[] ch = new Node[26]; boolean end; }
    static String best;
    static void dfs(Node u, StringBuilder cur) {
        if (cur.length() > best.length()) best = cur.toString();
        for (int k = 0; k < 26; k++) {
            if (u.ch[k] != null && u.ch[k].end) {
                cur.append((char)('a' + k));
                dfs(u.ch[k], cur);
                cur.deleteCharAt(cur.length() - 1);
            }
        }
    }
    public static String longestCompleteString(String[] words) {
        Node root = new Node();
        for (String w : words) {
            Node u = root;
            for (char c : w.toCharArray()) {
                if (u.ch[c - 'a'] == null) u.ch[c - 'a'] = new Node();
                u = u.ch[c - 'a'];
            }
            u.end = true;
        }
        best = "";
        dfs(root, new StringBuilder());
        return best.isEmpty() ? "NONE" : best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] w = new String[n];
        for (int i = 0; i < n; i++) w[i] = sc.next();
        System.out.println(longestCompleteString(w));
    }
}`,
    jsStart: `const fs = require("fs");

function longestCompleteString(words) {
  // Write your code here
  return "NONE";
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(longestCompleteString(t.slice(1, 1 + Number(t[0]))));`,
    jsSol: `const fs = require("fs");

function longestCompleteString(words) {
  const root = { ch: {}, end: false };
  for (const w of words) {
    let u = root;
    for (const c of w) { if (!u.ch[c]) u.ch[c] = { ch: {}, end: false }; u = u.ch[c]; }
    u.end = true;
  }
  let best = "";
  const dfs = (u, cur) => {
    if (cur.length > best.length) best = cur;
    for (let k = 0; k < 26; k++) {
      const ch = String.fromCharCode(97 + k);
      if (u.ch[ch] && u.ch[ch].end) dfs(u.ch[ch], cur + ch);
    }
  };
  dfs(root, "");
  return best || "NONE";
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(longestCompleteString(t.slice(1, 1 + Number(t[0]))));`,
  }),

  buildProblem({
    problemNumber: 105,
    title: "Count Words With Given Prefix",
    difficulty: "easy",
    tags: "Trie",
    subTags: ["String"],
    description:
      "Given n words and q prefix queries, for each query prefix output how many words in the dictionary start with that prefix.\n\nInput Format:\nFirst line: integers n and q\nSecond line: n space-separated words\nNext q lines: one prefix string per line\n\nOutput Format:\nOne integer count per query.",
    constraints: ["1 <= n, q <= 10^4"],
    hints: ["Store a prefixCount integer on every Trie node and increment it during insertion."],
    editorial: "Maintain prefixCount at each Trie node along insertion paths so prefix frequency queries run in O(len(prefix)) time.",
    timeComplexity: "O(sum of lengths)",
    spaceComplexity: "O(sum of dict lengths)",
    visible: [
      { input: "4 2\npay attention practice attend\nat\npa", output: "2\n1", explanation: "'attention' and 'attend' start with 'at'; 'pay' starts with 'pa'." },
      { input: "3 1\ncode leetcode win\nxyz", output: "0", explanation: "No word starts with 'xyz'." },
    ],
    hidden: [
      { input: "3 2\na ab abc\na\nabc", output: "3\n1" },
      { input: "4 2\ndog deer deal cat\nde\nc", output: "2\n1" },
      { input: "1 1\nhello\nhello", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q; cin >> n >> q;
    // Build Trie with prefix counts and answer q queries
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

struct Node { int ch[26]; int cnt = 0; Node() { fill(begin(ch), end(ch), -1); } };

int main() {
    int n, q; cin >> n >> q;
    vector<Node> nodes(1);
    for (int i = 0; i < n; i++) {
        string w; cin >> w;
        int u = 0;
        for (char c : w) {
            int k = c - 'a';
            if (nodes[u].ch[k] == -1) { nodes[u].ch[k] = nodes.size(); nodes.emplace_back(); }
            u = nodes[u].ch[k];
            nodes[u].cnt++;
        }
    }
    while (q--) {
        string p; cin >> p;
        int u = 0; bool ok = true;
        for (char c : p) {
            int k = c - 'a';
            if (nodes[u].ch[k] == -1) { ok = false; break; }
            u = nodes[u].ch[k];
        }
        cout << (ok ? nodes[u].cnt : 0) << "\\n";
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), q = sc.nextInt();
        // Build Trie with prefix counts and answer q queries
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class Node { Node[] ch = new Node[26]; int cnt; }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), q = sc.nextInt();
        Node root = new Node();
        for (int i = 0; i < n; i++) {
            String w = sc.next();
            Node u = root;
            for (char c : w.toCharArray()) {
                if (u.ch[c - 'a'] == null) u.ch[c - 'a'] = new Node();
                u = u.ch[c - 'a'];
                u.cnt++;
            }
        }
        StringBuilder sb = new StringBuilder();
        while (q-- > 0) {
            String p = sc.next();
            Node u = root; boolean ok = true;
            for (char c : p.toCharArray()) {
                if (u.ch[c - 'a'] == null) { ok = false; break; }
                u = u.ch[c - 'a'];
            }
            sb.append(ok ? u.cnt : 0).append("\\n");
        }
        System.out.print(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]), q = Number(t[1]);
// Build Trie with prefix counts and answer q queries`,
    jsSol: `const fs = require("fs");

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]), q = Number(t[1]);
const root = { ch: {}, cnt: 0 };
for (let i = 0; i < n; i++) {
  let u = root;
  for (const c of t[2 + i]) {
    if (!u.ch[c]) u.ch[c] = { ch: {}, cnt: 0 };
    u = u.ch[c]; u.cnt++;
  }
}
const out = [];
for (let i = 0; i < q; i++) {
  let u = root, ok = true;
  for (const c of t[2 + n + i]) {
    if (!u.ch[c]) { ok = false; break; }
    u = u.ch[c];
  }
  out.push(ok ? u.cnt : 0);
}
console.log(out.join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 106,
    title: "Replace Words Using Dictionary",
    difficulty: "medium",
    tags: "Trie",
    subTags: ["String", "Hash Table"],
    description:
      "Given a dictionary of n roots and a sentence of m words, replace every word in the sentence with the shortest root in the dictionary that is a prefix of that word.\n\nInput Format:\nFirst line: integers n and m\nSecond line: n root words\nThird line: m sentence words\n\nOutput Format:\nThe transformed m words separated by spaces.",
    constraints: ["1 <= n, m <= 1000"],
    hints: ["Insert all roots into a Trie and stop at the FIRST terminal node encountered while walking each sentence word."],
    editorial: "Walking each word through the root Trie and returning as soon as isEnd is true guarantees finding the shortest matching root prefix.",
    timeComplexity: "O(total chars)",
    spaceComplexity: "O(dict chars)",
    visible: [
      { input: "3 4\ncat bat rat\nthe cattle was rattled", output: "the cat was rat", explanation: "'cattle' -> 'cat', 'rattled' -> 'rat'." },
      { input: "3 5\na b c\naadsfasf absbs bbab cadsfafs", output: "a a b c", explanation: "Wait: 4 words here; each starts with a, a, b, c." },
    ].map((tc, i) => i === 1 ? { input: "3 4\na b c\naadsfasf absbs bbab cadsfafs", output: "a a b c", explanation: "Each word is replaced by its 1-letter root prefix." } : tc),
    hidden: [
      { input: "2 3\ncatt cat\ncattle by the", output: "cat by the" },
      { input: "1 2\nxyz\nabc def", output: "abc def" },
      { input: "2 3\na aa\naaa aab b", output: "a a b" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m; cin >> n >> m;
    vector<string> dict(n), sent(m);
    for (int i = 0; i < n; i++) cin >> dict[i];
    for (int i = 0; i < m; i++) cin >> sent[i];
    // Replace words using Trie
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

struct Node { int ch[26]; bool end = false; Node() { fill(ch, ch + 26, -1); } };

int main() {
    int n, m; cin >> n >> m;
    vector<Node> nodes(1);
    for (int i = 0; i < n; i++) {
        string r; cin >> r;
        int u = 0;
        for (char c : r) {
            int k = c - 'a';
            if (nodes[u].ch[k] == -1) { nodes[u].ch[k] = nodes.size(); nodes.emplace_back(); }
            u = nodes[u].ch[k];
        }
        nodes[u].end = true;
    }
    for (int i = 0; i < m; i++) {
        string w; cin >> w;
        int u = 0;
        string rep = w;
        for (int j = 0; j < (int)w.size(); j++) {
            int k = w[j] - 'a';
            if (nodes[u].ch[k] == -1) break;
            u = nodes[u].ch[k];
            if (nodes[u].end) { rep = w.substr(0, j + 1); break; }
        }
        cout << rep << (i + 1 < m ? " " : "");
    }
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        // Replace words using Trie
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class Node { Node[] ch = new Node[26]; boolean end; }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        Node root = new Node();
        for (int i = 0; i < n; i++) {
            String r = sc.next();
            Node u = root;
            for (char c : r.toCharArray()) {
                if (u.ch[c - 'a'] == null) u.ch[c - 'a'] = new Node();
                u = u.ch[c - 'a'];
            }
            u.end = true;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < m; i++) {
            String w = sc.next();
            Node u = root;
            String rep = w;
            for (int j = 0; j < w.length(); j++) {
                char c = w.charAt(j);
                if (u.ch[c - 'a'] == null) break;
                u = u.ch[c - 'a'];
                if (u.end) { rep = w.substring(0, j + 1); break; }
            }
            if (i > 0) sb.append(" ");
            sb.append(rep);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]), m = Number(t[1]);
// Replace words using Trie`,
    jsSol: `const fs = require("fs");

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]), m = Number(t[1]);
const root = { ch: {}, end: false };
for (let i = 0; i < n; i++) {
  let u = root;
  for (const c of t[2 + i]) { if (!u.ch[c]) u.ch[c] = { ch: {}, end: false }; u = u.ch[c]; }
  u.end = true;
}
const out = [];
for (let i = 0; i < m; i++) {
  const w = t[2 + n + i];
  let u = root, rep = w;
  for (let j = 0; j < w.length; j++) {
    const c = w[j];
    if (!u.ch[c]) break;
    u = u.ch[c];
    if (u.end) { rep = w.slice(0, j + 1); break; }
  }
  out.push(rep);
}
console.log(out.join(" "));`,
  }),

  buildProblem({
    problemNumber: 107,
    title: "Maximum XOR of Two Numbers in an Array",
    difficulty: "hard",
    tags: "Trie",
    subTags: ["Bit Manipulation"],
    description:
      "Given an integer array nums of non-negative integers, return the maximum result of nums[i] XOR nums[j].\n\nInput Format:\nFirst line: integer n\nSecond line: n non-negative integers\n\nOutput Format:\nSingle integer maximum XOR.",
    constraints: ["1 <= n <= 2 * 10^4", "0 <= nums[i] <= 2^30"],
    hints: ["Insert each number's 31-bit binary representation (MSB to LSB) into a bitwise Trie.", "To maximize XOR for x, greedily follow the opposite bit at each level."],
    editorial: "A binary Trie of depth 31 finds the best XOR partner for each element in O(31) time, solving the problem in O(31 * n).",
    timeComplexity: "O(31 * n)",
    spaceComplexity: "O(31 * n)",
    visible: [
      { input: "6\n3 10 5 25 2 8", output: "28", explanation: "5 ^ 25 = 28." },
      { input: "1\n0", output: "0", explanation: "0 ^ 0 = 0." },
    ],
    hidden: [
      { input: "4\n14 70 53 83", output: "115" },
      { input: "2\n8 10", output: "2" },
      { input: "5\n1 2 4 8 16", output: "24" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int findMaximumXOR(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << findMaximumXOR(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

struct BitNode { int ch[2] = {-1, -1}; };

int findMaximumXOR(vector<int>& nums) {
    vector<BitNode> nodes(1);
    auto insert = [&](int x) {
        int u = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (nodes[u].ch[bit] == -1) { nodes[u].ch[bit] = nodes.size(); nodes.emplace_back(); }
            u = nodes[u].ch[bit];
        }
    };
    int best = 0;
    for (int x : nums) {
        insert(x);
        int u = 0, cur = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (nodes[u].ch[1 - bit] != -1) { cur |= (1 << b); u = nodes[u].ch[1 - bit]; }
            else u = nodes[u].ch[bit];
        }
        best = max(best, cur);
    }
    return best;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << findMaximumXOR(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int findMaximumXOR(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(findMaximumXOR(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class Node { Node[] ch = new Node[2]; }
    public static int findMaximumXOR(int[] nums) {
        Node root = new Node();
        int best = 0;
        for (int x : nums) {
            Node u = root;
            for (int b = 30; b >= 0; b--) {
                int bit = (x >> b) & 1;
                if (u.ch[bit] == null) u.ch[bit] = new Node();
                u = u.ch[bit];
            }
            u = root;
            int cur = 0;
            for (int b = 30; b >= 0; b--) {
                int bit = (x >> b) & 1;
                if (u.ch[1 - bit] != null) { cur |= (1 << b); u = u.ch[1 - bit]; }
                else u = u.ch[bit];
            }
            best = Math.max(best, cur);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(findMaximumXOR(a));
    }
}`,
    jsStart: `const fs = require("fs");

function findMaximumXOR(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(findMaximumXOR(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function findMaximumXOR(nums) {
  const root = [null, null];
  let best = 0;
  for (const x of nums) {
    let u = root;
    for (let b = 30; b >= 0; b--) {
      const bit = (x >> b) & 1;
      if (!u[bit]) u[bit] = [null, null];
      u = u[bit];
    }
    u = root;
    let cur = 0;
    for (let b = 30; b >= 0; b--) {
      const bit = (x >> b) & 1;
      if (u[1 - bit]) { cur |= (1 << b); u = u[1 - bit]; }
      else u = u[bit];
    }
    if (cur > best) best = cur;
  }
  return best;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(findMaximumXOR(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 108,
    title: "Search Suggestions System",
    difficulty: "medium",
    tags: "Trie",
    subTags: ["String", "Sorting"],
    description:
      "Given n lowercase product names and a searchWord, after each character of searchWord is typed, suggest at most 3 lexicographically smallest products sharing the typed prefix (or NONE if no product matches).\n\nInput Format:\nFirst line: integer n\nSecond line: n lowercase words\nThird line: searchWord\n\nOutput Format:\nOne line per prefix of searchWord containing up to 3 space-separated suggestions, or NONE.",
    constraints: ["1 <= n <= 1000", "1 <= searchWord.length <= 100"],
    hints: ["Sort products lexicographically, insert into a Trie storing up to 3 suggestions at each node."],
    editorial: "Sorting products first ensures that the first 3 products passing through any Trie node are the lexicographically smallest 3 suggestions for that prefix.",
    timeComplexity: "O(N log N + total chars)",
    spaceComplexity: "O(total chars)",
    visible: [
      { input: "5\nmobile mouse moneypot monitor mousepad\nmouse", output: "mobile moneypot monitor\nmobile moneypot monitor\nmouse mousepad\nmouse mousepad\nmouse mousepad", explanation: "Suggestions after typing m, mo, mou, mous, mouse." },
      { input: "1\nhavana\nhat", output: "havana\nhavana\nNONE", explanation: "'hat' has no matches." },
    ],
    hidden: [
      { input: "3\nbags baggage banner\nbag", output: "baggage bags banner\nbaggage bags banner\nbaggage bags" },
      { input: "2\ncar cat\ndog", output: "NONE\nNONE\nNONE" },
      { input: "4\na ab abc abcd\nabc", output: "a ab abc\nab abc abcd\nabc abcd" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    vector<string> prod(n);
    for (int i = 0; i < n; i++) cin >> prod[i];
    string sw; cin >> sw;
    // Build Trie suggestions
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

struct Node { int ch[26]; vector<string> top; Node() { fill(begin(ch), end(ch), -1); } };

int main() {
    int n; cin >> n;
    vector<string> prod(n);
    for (int i = 0; i < n; i++) cin >> prod[i];
    string sw; cin >> sw;
    sort(prod.begin(), prod.end());
    vector<Node> nodes(1);
    for (auto &p : prod) {
        int u = 0;
        for (char c : p) {
            int k = c - 'a';
            if (nodes[u].ch[k] == -1) { nodes[u].ch[k] = nodes.size(); nodes.emplace_back(); }
            u = nodes[u].ch[k];
            if (nodes[u].top.size() < 3) nodes[u].top.push_back(p);
        }
    }
    int u = 0; bool dead = false;
    for (char c : sw) {
        if (!dead && nodes[u].ch[c - 'a'] != -1) {
            u = nodes[u].ch[c - 'a'];
            for (int i = 0; i < (int)nodes[u].top.size(); i++)
                cout << nodes[u].top[i] << (i + 1 < (int)nodes[u].top.size() ? " " : "");
            cout << "\\n";
        } else {
            dead = true;
            cout << "NONE\\n";
        }
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] prod = new String[n];
        for (int i = 0; i < n; i++) prod[i] = sc.next();
        String sw = sc.next();
        // Build Trie suggestions
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class Node { Node[] ch = new Node[26]; List<String> top = new ArrayList<>(); }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] prod = new String[n];
        for (int i = 0; i < n; i++) prod[i] = sc.next();
        String sw = sc.next();
        Arrays.sort(prod);
        Node root = new Node();
        for (String p : prod) {
            Node u = root;
            for (char c : p.toCharArray()) {
                if (u.ch[c - 'a'] == null) u.ch[c - 'a'] = new Node();
                u = u.ch[c - 'a'];
                if (u.top.size() < 3) u.top.add(p);
            }
        }
        Node u = root; boolean dead = false;
        StringBuilder sb = new StringBuilder();
        for (char c : sw.toCharArray()) {
            if (!dead && u.ch[c - 'a'] != null) {
                u = u.ch[c - 'a'];
                sb.append(String.join(" ", u.top)).append("\\n");
            } else {
                dead = true;
                sb.append("NONE\\n");
            }
        }
        System.out.print(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]), prod = t.slice(1, 1 + n), sw = t[1 + n];
// Build Trie suggestions`,
    jsSol: `const fs = require("fs");

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]), prod = t.slice(1, 1 + n).sort(), sw = t[1 + n];
const root = { ch: {}, top: [] };
for (const p of prod) {
  let u = root;
  for (const c of p) {
    if (!u.ch[c]) u.ch[c] = { ch: {}, top: [] };
    u = u.ch[c];
    if (u.top.length < 3) u.top.push(p);
  }
}
let u = root, dead = false;
const out = [];
for (const c of sw) {
  if (!dead && u.ch[c]) { u = u.ch[c]; out.push(u.top.join(" ")); }
  else { dead = true; out.push("NONE"); }
}
console.log(out.join("\\n"));`,
  }),
];

module.exports = batch6;
