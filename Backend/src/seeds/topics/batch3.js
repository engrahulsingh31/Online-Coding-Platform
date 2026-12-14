const { buildProblem } = require("../problemBuilder");

const batch3 = [
  // ======================== 7. LINKED LIST (37-42) ========================
  buildProblem({
    problemNumber: 37,
    title: "Reverse Linked List",
    difficulty: "easy",
    tags: "Linked List",
    subTags: ["Recursion"],
    description:
      "Given the head of a singly linked list of n integers, reverse the list and return the reversed list.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated node values\n\nOutput Format:\nReversed node values separated by spaces (or EMPTY if n == 0).",
    constraints: ["0 <= n <= 5000", "-5000 <= Node.val <= 5000"],
    hints: ["Keep track of prev, curr, and next pointers.", "At each step set curr.next = prev, then advance prev and curr."],
    editorial: "Iterative three-pointer reversal flips each next pointer in a single O(n) pass using O(1) extra memory.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5\n1 2 3 4 5", output: "5 4 3 2 1", explanation: "Reversing 1->2->3->4->5 produces 5->4->3->2->1." },
      { input: "2\n1 2", output: "2 1", explanation: "Reversing 1->2 produces 2->1." },
    ],
    hidden: [
      { input: "1\n7", output: "7" },
      { input: "0", output: "EMPTY" },
      { input: "4\n-1 0 1 2", output: "2 1 0 -1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* reverseList(ListNode* head) {
    // Write your code here
    return head;
}

int main() {
    int n; if (!(cin >> n) || n == 0) { cout << "EMPTY\\n"; return 0; }
    ListNode dummy(0), *tail = &dummy;
    for (int i = 0, x; i < n; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    ListNode* res = reverseList(dummy.next);
    while (res) { cout << res->val << (res->next ? " " : ""); res = res->next; }
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}

int main() {
    int n; if (!(cin >> n) || n == 0) { cout << "EMPTY\\n"; return 0; }
    ListNode dummy(0), *tail = &dummy;
    for (int i = 0, x; i < n; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    ListNode* res = reverseList(dummy.next);
    while (res) { cout << res->val << (res->next ? " " : ""); res = res->next; }
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }

    public static ListNode reverseList(ListNode head) {
        // Write your code here
        return head;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) { System.out.println("EMPTY"); return; }
        int n = sc.nextInt();
        if (n == 0) { System.out.println("EMPTY"); return; }
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        ListNode res = reverseList(dummy.next);
        StringBuilder sb = new StringBuilder();
        while (res != null) { if (sb.length() > 0) sb.append(" "); sb.append(res.val); res = res.next; }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }

    public static ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode nxt = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) { System.out.println("EMPTY"); return; }
        int n = sc.nextInt();
        if (n == 0) { System.out.println("EMPTY"); return; }
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        ListNode res = reverseList(dummy.next);
        StringBuilder sb = new StringBuilder();
        while (res != null) { if (sb.length() > 0) sb.append(" "); sb.append(res.val); res = res.next; }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function reverseList(head) {
  // Write your code here
  return head;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0] || 0;
if (n === 0) { console.log("EMPTY"); } else {
  const dummy = new ListNode(0); let tail = dummy;
  for (let i = 0; i < n; i++) { tail.next = new ListNode(t[1 + i]); tail = tail.next; }
  let res = reverseList(dummy.next), out = [];
  while (res) { out.push(res.val); res = res.next; }
  console.log(out.join(" "));
}`,
    jsSol: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const nxt = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nxt;
  }
  return prev;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0] || 0;
if (n === 0) { console.log("EMPTY"); } else {
  const dummy = new ListNode(0); let tail = dummy;
  for (let i = 0; i < n; i++) { tail.next = new ListNode(t[1 + i]); tail = tail.next; }
  let res = reverseList(dummy.next), out = [];
  while (res) { out.push(res.val); res = res.next; }
  console.log(out.join(" "));
}`,
  }),

  buildProblem({
    problemNumber: 38,
    title: "Middle of the Linked List",
    difficulty: "easy",
    tags: "Linked List",
    subTags: ["Two Pointers"],
    description:
      "Given the head of a singly linked list, return the value of the middle node. If there are two middle nodes, return the second middle node's value.\n\nInput Format:\nFirst line: integer n\nSecond line: n node values\n\nOutput Format:\nValue of the middle node.",
    constraints: ["1 <= n <= 100"],
    hints: ["Move slow pointer 1 step and fast pointer 2 steps at a time."],
    editorial: "When the fast pointer reaches the end, the slow pointer is at the middle (or second middle for even length).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5\n1 2 3 4 5", output: "3", explanation: "Middle node of [1,2,3,4,5] is 3." },
      { input: "6\n1 2 3 4 5 6", output: "4", explanation: "Second middle node of [1,2,3,4,5,6] is 4." },
    ],
    hidden: [
      { input: "1\n10", output: "10" },
      { input: "2\n7 8", output: "8" },
      { input: "4\n10 20 30 40", output: "30" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

ListNode* middleNode(ListNode* head) {
    // Write your code here
    return head;
}

int main() {
    int n; cin >> n;
    ListNode dummy(0), *tail = &dummy;
    for (int i = 0, x; i < n; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    cout << middleNode(dummy.next)->val << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

ListNode* middleNode(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

int main() {
    int n; cin >> n;
    ListNode dummy(0), *tail = &dummy;
    for (int i = 0, x; i < n; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    cout << middleNode(dummy.next)->val << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static ListNode middleNode(ListNode head) {
        // Write your code here
        return head;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        System.out.println(middleNode(dummy.next).val);
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static ListNode middleNode(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < n; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        System.out.println(middleNode(dummy.next).val);
    }
}`,
    jsStart: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function middleNode(head) {
  // Write your code here
  return head;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const dummy = new ListNode(0); let tail = dummy;
for (let i = 0; i < t[0]; i++) { tail.next = new ListNode(t[1 + i]); tail = tail.next; }
console.log(middleNode(dummy.next).val);`,
    jsSol: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const dummy = new ListNode(0); let tail = dummy;
for (let i = 0; i < t[0]; i++) { tail.next = new ListNode(t[1 + i]); tail = tail.next; }
console.log(middleNode(dummy.next).val);`,
  }),

  buildProblem({
    problemNumber: 39,
    title: "Merge Two Sorted Lists",
    difficulty: "easy",
    tags: "Linked List",
    subTags: ["Two Pointers"],
    description:
      "Merge two sorted linked lists of lengths n and m into one sorted linked list.\n\nInput Format:\nFirst line: integers n and m\nSecond line: n sorted integers (omitted if n==0)\nThird line: m sorted integers (omitted if m==0)\n\nOutput Format:\nMerged sorted values separated by spaces, or EMPTY if both are empty.",
    constraints: ["0 <= n, m <= 5000"],
    hints: ["Use a dummy head node and splice the smaller head node at each step."],
    editorial: "Maintain a dummy head and tail pointer; repeatedly attach the smaller of l1 and l2 until one is null, then attach the remainder.",
    timeComplexity: "O(n + m)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "3 3\n1 2 4\n1 3 4", output: "1 1 2 3 4 4", explanation: "Merged sorted list." },
      { input: "0 1\n5", output: "5", explanation: "One list empty, other is [5]." },
    ],
    hidden: [
      { input: "0 0", output: "EMPTY" },
      { input: "2 2\n-5 10\n-3 2", output: "-5 -3 2 10" },
      { input: "3 1\n1 2 3\n0", output: "0 1 2 3" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    // Write your code here
    return l1 ? l1 : l2;
}

int main() {
    int n, m; cin >> n >> m;
    ListNode d1(0), d2(0), *t1 = &d1, *t2 = &d2;
    for (int i = 0, x; i < n; i++) { cin >> x; t1->next = new ListNode(x); t1 = t1->next; }
    for (int i = 0, x; i < m; i++) { cin >> x; t2->next = new ListNode(x); t2 = t2->next; }
    ListNode* res = mergeTwoLists(d1.next, d2.next);
    if (!res) cout << "EMPTY\\n";
    else { while (res) { cout << res->val << (res->next ? " " : ""); res = res->next; } cout << "\\n"; }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(0), *tail = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }
        else { tail->next = l2; l2 = l2->next; }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}

int main() {
    int n, m; cin >> n >> m;
    ListNode d1(0), d2(0), *t1 = &d1, *t2 = &d2;
    for (int i = 0, x; i < n; i++) { cin >> x; t1->next = new ListNode(x); t1 = t1->next; }
    for (int i = 0, x; i < m; i++) { cin >> x; t2->next = new ListNode(x); t2 = t2->next; }
    ListNode* res = mergeTwoLists(d1.next, d2.next);
    if (!res) cout << "EMPTY\\n";
    else { while (res) { cout << res->val << (res->next ? " " : ""); res = res->next; } cout << "\\n"; }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        // Write your code here
        return l1 != null ? l1 : l2;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        ListNode d1 = new ListNode(0), d2 = new ListNode(0), t1 = d1, t2 = d2;
        for (int i = 0; i < n; i++) { t1.next = new ListNode(sc.nextInt()); t1 = t1.next; }
        for (int i = 0; i < m; i++) { t2.next = new ListNode(sc.nextInt()); t2 = t2.next; }
        ListNode res = mergeTwoLists(d1.next, d2.next);
        if (res == null) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            while (res != null) { if (sb.length() > 0) sb.append(" "); sb.append(res.val); res = res.next; }
            System.out.println(sb.toString());
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0), tail = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
            else { tail.next = l2; l2 = l2.next; }
            tail = tail.next;
        }
        tail.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        ListNode d1 = new ListNode(0), d2 = new ListNode(0), t1 = d1, t2 = d2;
        for (int i = 0; i < n; i++) { t1.next = new ListNode(sc.nextInt()); t1 = t1.next; }
        for (int i = 0; i < m; i++) { t2.next = new ListNode(sc.nextInt()); t2 = t2.next; }
        ListNode res = mergeTwoLists(d1.next, d2.next);
        if (res == null) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            while (res != null) { if (sb.length() > 0) sb.append(" "); sb.append(res.val); res = res.next; }
            System.out.println(sb.toString());
        }
    }
}`,
    jsStart: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function mergeTwoLists(l1, l2) {
  // Write your code here
  return l1 || l2;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], m = t[1];
const d1 = new ListNode(0), d2 = new ListNode(0);
let t1 = d1, t2 = d2;
for (let i = 0; i < n; i++) { t1.next = new ListNode(t[2 + i]); t1 = t1.next; }
for (let i = 0; i < m; i++) { t2.next = new ListNode(t[2 + n + i]); t2 = t2.next; }
let res = mergeTwoLists(d1.next, d2.next), out = [];
while (res) { out.push(res.val); res = res.next; }
console.log(out.length ? out.join(" ") : "EMPTY");`,
    jsSol: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], m = t[1];
const d1 = new ListNode(0), d2 = new ListNode(0);
let t1 = d1, t2 = d2;
for (let i = 0; i < n; i++) { t1.next = new ListNode(t[2 + i]); t1 = t1.next; }
for (let i = 0; i < m; i++) { t2.next = new ListNode(t[2 + n + i]); t2 = t2.next; }
let res = mergeTwoLists(d1.next, d2.next), out = [];
while (res) { out.push(res.val); res = res.next; }
console.log(out.length ? out.join(" ") : "EMPTY");`,
  }),

  buildProblem({
    problemNumber: 40,
    title: "Remove Nth Node From End of List",
    difficulty: "medium",
    tags: "Linked List",
    subTags: ["Two Pointers"],
    description:
      "Given the head of a linked list of length L and integer n, remove the n-th node from the end of the list and return its head.\n\nInput Format:\nFirst line: integers L and n\nSecond line: L node values\n\nOutput Format:\nRemaining values separated by spaces, or EMPTY if list becomes empty.",
    constraints: ["1 <= L <= 1000", "1 <= n <= L"],
    hints: ["Use a dummy node before head.", "Advance fast pointer n+1 steps ahead of slow pointer, then move both until fast is null."],
    editorial: "Two pointers separated by n+1 nodes ensure slow stops right before the target node so slow.next = slow.next.next removes it cleanly (even when removing head).",
    timeComplexity: "O(L)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5 2\n1 2 3 4 5", output: "1 2 3 5", explanation: "2nd from end is 4; remaining: 1 2 3 5." },
      { input: "1 1\n1", output: "EMPTY", explanation: "Removing the only node leaves an empty list." },
    ],
    hidden: [
      { input: "2 1\n1 2", output: "1" },
      { input: "2 2\n1 2", output: "2" },
      { input: "4 4\n10 20 30 40", output: "20 30 40" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

ListNode* removeNthFromEnd(ListNode* head, int n) {
    // Write your code here
    return head;
}

int main() {
    int L, n; cin >> L >> n;
    ListNode dummy(0), *tail = &dummy;
    for (int i = 0, x; i < L; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    ListNode* res = removeNthFromEnd(dummy.next, n);
    if (!res) cout << "EMPTY\\n";
    else { while (res) { cout << res->val << (res->next ? " " : ""); res = res->next; } cout << "\\n"; }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0); dummy.next = head;
    ListNode *slow = &dummy, *fast = &dummy;
    for (int i = 0; i <= n; i++) fast = fast->next;
    while (fast) { slow = slow->next; fast = fast->next; }
    slow->next = slow->next->next;
    return dummy.next;
}

int main() {
    int L, n; cin >> L >> n;
    ListNode dummy(0), *tail = &dummy;
    for (int i = 0, x; i < L; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    ListNode* res = removeNthFromEnd(dummy.next, n);
    if (!res) cout << "EMPTY\\n";
    else { while (res) { cout << res->val << (res->next ? " " : ""); res = res->next; } cout << "\\n"; }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static ListNode removeNthFromEnd(ListNode head, int n) {
        // Write your code here
        return head;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int L = sc.nextInt(), n = sc.nextInt();
        ListNode d = new ListNode(0), tail = d;
        for (int i = 0; i < L; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        ListNode res = removeNthFromEnd(d.next, n);
        if (res == null) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            while (res != null) { if (sb.length() > 0) sb.append(" "); sb.append(res.val); res = res.next; }
            System.out.println(sb.toString());
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0); dummy.next = head;
        ListNode slow = dummy, fast = dummy;
        for (int i = 0; i <= n; i++) fast = fast.next;
        while (fast != null) { slow = slow.next; fast = fast.next; }
        slow.next = slow.next.next;
        return dummy.next;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int L = sc.nextInt(), n = sc.nextInt();
        ListNode d = new ListNode(0), tail = d;
        for (int i = 0; i < L; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        ListNode res = removeNthFromEnd(d.next, n);
        if (res == null) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            while (res != null) { if (sb.length() > 0) sb.append(" "); sb.append(res.val); res = res.next; }
            System.out.println(sb.toString());
        }
    }
}`,
    jsStart: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function removeNthFromEnd(head, n) {
  // Write your code here
  return head;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const L = t[0], n = t[1], d = new ListNode(0); let tail = d;
for (let i = 0; i < L; i++) { tail.next = new ListNode(t[2 + i]); tail = tail.next; }
let res = removeNthFromEnd(d.next, n), out = [];
while (res) { out.push(res.val); res = res.next; }
console.log(out.length ? out.join(" ") : "EMPTY");`,
    jsSol: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let slow = dummy, fast = dummy;
  for (let i = 0; i <= n; i++) fast = fast.next;
  while (fast) { slow = slow.next; fast = fast.next; }
  slow.next = slow.next.next;
  return dummy.next;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const L = t[0], n = t[1], d = new ListNode(0); let tail = d;
for (let i = 0; i < L; i++) { tail.next = new ListNode(t[2 + i]); tail = tail.next; }
let res = removeNthFromEnd(d.next, n), out = [];
while (res) { out.push(res.val); res = res.next; }
console.log(out.length ? out.join(" ") : "EMPTY");`,
  }),

  buildProblem({
    problemNumber: 41,
    title: "Palindrome Linked List",
    difficulty: "easy",
    tags: "Linked List",
    subTags: ["Two Pointers"],
    description:
      "Given the head of a singly linked list, return true if it is a palindrome or false otherwise.\n\nInput Format:\nFirst line: integer n\nSecond line: n integers\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= n <= 10^5"],
    hints: ["Find the middle using slow/fast pointers, reverse the second half, and compare both halves."],
    editorial: "O(1) space solution finds the midpoint, reverses the second half in-place, and compares node values.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "4\n1 2 2 1", output: "true", explanation: "1->2->2->1 reads the same forward and backward." },
      { input: "2\n1 2", output: "false", explanation: "1->2 is not a palindrome." },
    ],
    hidden: [
      { input: "1\n9", output: "true" },
      { input: "5\n1 2 3 2 1", output: "true" },
      { input: "4\n1 2 3 1", output: "false" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

bool isPalindromeList(ListNode* head) {
    // Write your code here
    return false;
}

int main() {
    int n; cin >> n;
    ListNode d(0), *tail = &d;
    for (int i = 0, x; i < n; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    cout << (isPalindromeList(d.next) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

bool isPalindromeList(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    ListNode *prev = nullptr;
    while (slow) { ListNode* nxt = slow->next; slow->next = prev; prev = slow; slow = nxt; }
    while (prev) {
        if (head->val != prev->val) return false;
        head = head->next; prev = prev->next;
    }
    return true;
}

int main() {
    int n; cin >> n;
    ListNode d(0), *tail = &d;
    for (int i = 0, x; i < n; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    cout << (isPalindromeList(d.next) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static boolean isPalindromeList(ListNode head) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ListNode d = new ListNode(0), tail = d;
        for (int i = 0; i < n; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        System.out.println(isPalindromeList(d.next) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static boolean isPalindromeList(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
        ListNode prev = null;
        while (slow != null) { ListNode nxt = slow.next; slow.next = prev; prev = slow; slow = nxt; }
        while (prev != null) {
            if (head.val != prev.val) return false;
            head = head.next; prev = prev.next;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ListNode d = new ListNode(0), tail = d;
        for (int i = 0; i < n; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        System.out.println(isPalindromeList(d.next) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function isPalindromeList(head) {
  // Write your code here
  return false;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const d = new ListNode(0); let tail = d;
for (let i = 0; i < t[0]; i++) { tail.next = new ListNode(t[1 + i]); tail = tail.next; }
console.log(isPalindromeList(d.next) ? "true" : "false");`,
    jsSol: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function isPalindromeList(head) {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  let prev = null;
  while (slow) { const nxt = slow.next; slow.next = prev; prev = slow; slow = nxt; }
  while (prev) {
    if (head.val !== prev.val) return false;
    head = head.next; prev = prev.next;
  }
  return true;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const d = new ListNode(0); let tail = d;
for (let i = 0; i < t[0]; i++) { tail.next = new ListNode(t[1 + i]); tail = tail.next; }
console.log(isPalindromeList(d.next) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 42,
    title: "Reorder List",
    difficulty: "medium",
    tags: "Linked List",
    subTags: ["Two Pointers"],
    description:
      "Given a singly linked list L0 -> L1 -> ... -> Ln-1 -> Ln, reorder it in-place to L0 -> Ln -> L1 -> Ln-1 -> L2 -> Ln-2 -> ...\n\nInput Format:\nFirst line: integer n\nSecond line: n integers\n\nOutput Format:\nReordered values separated by spaces.",
    constraints: ["1 <= n <= 5 * 10^4"],
    hints: ["1) Find middle, 2) Reverse second half, 3) Interleave first and second halves."],
    editorial: "Split the list at the midpoint, reverse the second half, and merge the two halves alternately.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "4\n1 2 3 4", output: "1 4 2 3", explanation: "Reordered to 1 -> 4 -> 2 -> 3." },
      { input: "5\n1 2 3 4 5", output: "1 5 2 4 3", explanation: "Reordered to 1 -> 5 -> 2 -> 4 -> 3." },
    ],
    hidden: [
      { input: "1\n1", output: "1" },
      { input: "2\n1 2", output: "1 2" },
      { input: "6\n10 20 30 40 50 60", output: "10 60 20 50 30 40" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

void reorderList(ListNode* head) {
    // Write your code here
}

int main() {
    int n; cin >> n;
    ListNode d(0), *tail = &d;
    for (int i = 0, x; i < n; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    reorderList(d.next);
    ListNode* cur = d.next;
    while (cur) { cout << cur->val << (cur->next ? " " : ""); cur = cur->next; }
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int x): val(x), next(nullptr) {} };

void reorderList(ListNode* head) {
    if (!head || !head->next) return;
    ListNode *slow = head, *fast = head;
    while (fast->next && fast->next->next) { slow = slow->next; fast = fast->next->next; }
    ListNode *prev = nullptr, *curr = slow->next;
    slow->next = nullptr;
    while (curr) { ListNode* nxt = curr->next; curr->next = prev; prev = curr; curr = nxt; }
    ListNode *first = head, *second = prev;
    while (second) {
        ListNode *t1 = first->next, *t2 = second->next;
        first->next = second;
        second->next = t1;
        first = t1; second = t2;
    }
}

int main() {
    int n; cin >> n;
    ListNode d(0), *tail = &d;
    for (int i = 0, x; i < n; i++) { cin >> x; tail->next = new ListNode(x); tail = tail->next; }
    reorderList(d.next);
    ListNode* cur = d.next;
    while (cur) { cout << cur->val << (cur->next ? " " : ""); cur = cur->next; }
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static void reorderList(ListNode head) {
        // Write your code here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ListNode d = new ListNode(0), tail = d;
        for (int i = 0; i < n; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        reorderList(d.next);
        StringBuilder sb = new StringBuilder();
        for (ListNode cur = d.next; cur != null; cur = cur.next) {
            if (sb.length() > 0) sb.append(" ");
            sb.append(cur.val);
        }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public static void reorderList(ListNode head) {
        if (head == null || head.next == null) return;
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }
        ListNode prev = null, curr = slow.next;
        slow.next = null;
        while (curr != null) { ListNode nxt = curr.next; curr.next = prev; prev = curr; curr = nxt; }
        ListNode first = head, second = prev;
        while (second != null) {
            ListNode t1 = first.next, t2 = second.next;
            first.next = second;
            second.next = t1;
            first = t1; second = t2;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ListNode d = new ListNode(0), tail = d;
        for (int i = 0; i < n; i++) { tail.next = new ListNode(sc.nextInt()); tail = tail.next; }
        reorderList(d.next);
        StringBuilder sb = new StringBuilder();
        for (ListNode cur = d.next; cur != null; cur = cur.next) {
            if (sb.length() > 0) sb.append(" ");
            sb.append(cur.val);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function reorderList(head) {
  // Write your code here
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const d = new ListNode(0); let tail = d;
for (let i = 0; i < t[0]; i++) { tail.next = new ListNode(t[1 + i]); tail = tail.next; }
reorderList(d.next);
let cur = d.next, out = [];
while (cur) { out.push(cur.val); cur = cur.next; }
console.log(out.join(" "));`,
    jsSol: `const fs = require("fs");
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }

function reorderList(head) {
  if (!head || !head.next) return;
  let slow = head, fast = head;
  while (fast.next && fast.next.next) { slow = slow.next; fast = fast.next.next; }
  let prev = null, curr = slow.next;
  slow.next = null;
  while (curr) { const nxt = curr.next; curr.next = prev; prev = curr; curr = nxt; }
  let first = head, second = prev;
  while (second) {
    const t1 = first.next, t2 = second.next;
    first.next = second;
    second.next = t1;
    first = t1; second = t2;
  }
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const d = new ListNode(0); let tail = d;
for (let i = 0; i < t[0]; i++) { tail.next = new ListNode(t[1 + i]); tail = tail.next; }
reorderList(d.next);
let cur = d.next, out = [];
while (cur) { out.push(cur.val); cur = cur.next; }
console.log(out.join(" "));`,
  }),

  // ======================== 8. STACK (43-48) ========================
  buildProblem({
    problemNumber: 43,
    title: "Valid Parentheses",
    difficulty: "easy",
    tags: "Stack",
    subTags: ["String"],
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid (brackets closed in correct order).\n\nInput Format:\nSingle string s.\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= s.length <= 10^4"],
    hints: ["Push opening brackets onto a stack.", "When seeing a closing bracket, check if stack top matches its opening counterpart."],
    editorial: "Use a stack to track unclosed opening brackets. Each closing bracket must match the stack top; at the end the stack must be empty.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "()[]{}", output: "true", explanation: "All brackets match properly." },
      { input: "(]", output: "false", explanation: "'(' cannot be closed by ']'." },
    ],
    hidden: [
      { input: "([{}])", output: "true" },
      { input: "([)]", output: "false" },
      { input: "(((", output: "false" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool isValid(const string& s) {
    // Write your code here
    return false;
}

int main() {
    string s; cin >> s;
    cout << (isValid(s) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{'))
                return false;
        }
    }
    return st.empty();
}

int main() {
    string s; cin >> s;
    cout << (isValid(s) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean isValid(String s) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isValid(sc.next()) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') st.push(c);
            else {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{'))
                    return false;
            }
        }
        return st.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isValid(sc.next()) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function isValid(s) {
  // Write your code here
  return false;
}

console.log(isValid(fs.readFileSync(0, "utf8").trim()) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function isValid(s) {
  const st = [], map = { ")": "(", "]": "[", "}": "{" };
  for (const c of s) {
    if (c === "(" || c === "[" || c === "{") st.push(c);
    else if (st.pop() !== map[c]) return false;
  }
  return st.length === 0;
}

console.log(isValid(fs.readFileSync(0, "utf8").trim()) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 44,
    title: "Evaluate Reverse Polish Notation",
    difficulty: "medium",
    tags: "Stack",
    subTags: ["Math"],
    description:
      "Evaluate an arithmetic expression in Reverse Polish Notation (operators +, -, *, / where division truncates toward zero).\n\nInput Format:\nFirst line: integer n (number of tokens)\nSecond line: n space-separated tokens\n\nOutput Format:\nSingle integer result.",
    constraints: ["1 <= n <= 10^4"],
    hints: ["Push operands onto a stack; pop two operands whenever an operator appears."],
    editorial: "Process tokens left to right: numbers go onto the stack; operators pop b then a, compute a op b (truncating division toward zero), and push the result.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "5\n2 1 + 3 *", output: "9", explanation: "((2 + 1) * 3) = 9." },
      { input: "5\n4 13 5 / +", output: "6", explanation: "(4 + (13 / 5)) = 6." },
    ],
    hidden: [
      { input: "13\n10 6 9 3 + -11 * / * 17 + 5 +", output: "22" },
      { input: "3\n-6 4 /", output: "-1" },
      { input: "1\n42", output: "42" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long evalRPN(vector<string>& tokens) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<string> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    cout << evalRPN(t) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long evalRPN(vector<string>& tokens) {
    stack<long long> st;
    for (auto &tk : tokens) {
        if (tk == "+" || tk == "-" || tk == "*" || tk == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (tk == "+") st.push(a + b);
            else if (tk == "-") st.push(a - b);
            else if (tk == "*") st.push(a * b);
            else st.push(a / b);
        } else st.push(stoll(tk));
    }
    return st.top();
}

int main() {
    int n; cin >> n;
    vector<string> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    cout << evalRPN(t) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long evalRPN(String[] tokens) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] t = new String[n];
        for (int i = 0; i < n; i++) t[i] = sc.next();
        System.out.println(evalRPN(t));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long evalRPN(String[] tokens) {
        Deque<Long> st = new ArrayDeque<>();
        for (String tk : tokens) {
            if (tk.equals("+") || tk.equals("-") || tk.equals("*") || tk.equals("/")) {
                long b = st.pop(), a = st.pop();
                if (tk.equals("+")) st.push(a + b);
                else if (tk.equals("-")) st.push(a - b);
                else if (tk.equals("*")) st.push(a * b);
                else st.push(a / b);
            } else st.push(Long.parseLong(tk));
        }
        return st.pop();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] t = new String[n];
        for (int i = 0; i < n; i++) t[i] = sc.next();
        System.out.println(evalRPN(t));
    }
}`,
    jsStart: `const fs = require("fs");

function evalRPN(tokens) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(evalRPN(t.slice(1, 1 + Number(t[0]))));`,
    jsSol: `const fs = require("fs");

function evalRPN(tokens) {
  const st = [];
  for (const tk of tokens) {
    if (tk === "+" || tk === "-" || tk === "*" || tk === "/") {
      const b = st.pop(), a = st.pop();
      if (tk === "+") st.push(a + b);
      else if (tk === "-") st.push(a - b);
      else if (tk === "*") st.push(a * b);
      else st.push(Math.trunc(a / b));
    } else st.push(Number(tk));
  }
  return st[0] === 0 ? 0 : st[0];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(evalRPN(t.slice(1, 1 + Number(t[0]))));`,
  }),

  buildProblem({
    problemNumber: 45,
    title: "Daily Temperatures",
    difficulty: "medium",
    tags: "Stack",
    subTags: ["Monotonic Stack", "Array"],
    description:
      "Given an array of daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after day i to get a warmer temperature (or 0 if none).\n\nInput Format:\nFirst line: integer n\nSecond line: n integers\n\nOutput Format:\nn space-separated integers.",
    constraints: ["1 <= n <= 10^5", "30 <= temperatures[i] <= 100"],
    hints: ["Maintain a monotonic decreasing stack of day indices.", "When today is warmer than stack top idx, answer[idx] = today - idx."],
    editorial: "Each index is pushed and popped from the monotonic decreasing stack at most once, yielding O(n) total runtime.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "8\n73 74 75 71 69 72 76 73", output: "1 1 4 2 1 1 0 0", explanation: "Wait days for next warmer temperature." },
      { input: "4\n30 40 50 60", output: "1 1 1 0", explanation: "Each day is warmer than the previous." },
    ],
    hidden: [
      { input: "3\n90 80 70", output: "0 0 0" },
      { input: "1\n50", output: "0" },
      { input: "5\n55 55 55 60 50", output: "3 2 1 0 0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> dailyTemperatures(vector<int>& temp) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = dailyTemperatures(a);
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> dailyTemperatures(vector<int>& temp) {
    int n = temp.size();
    vector<int> ans(n, 0);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && temp[i] > temp[st.top()]) {
            ans[st.top()] = i - st.top();
            st.pop();
        }
        st.push(i);
    }
    return ans;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = dailyTemperatures(a);
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] dailyTemperatures(int[] temp) {
        // Write your code here
        return new int[temp.length];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] res = dailyTemperatures(a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] dailyTemperatures(int[] temp) {
        int n = temp.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && temp[i] > temp[st.peek()]) {
                int idx = st.pop();
                ans[idx] = i - idx;
            }
            st.push(i);
        }
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] res = dailyTemperatures(a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function dailyTemperatures(temp) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(dailyTemperatures(t.slice(1, 1 + t[0])).join(" "));`,
    jsSol: `const fs = require("fs");

function dailyTemperatures(temp) {
  const ans = new Array(temp.length).fill(0), st = [];
  for (let i = 0; i < temp.length; i++) {
    while (st.length && temp[i] > temp[st[st.length - 1]]) {
      const idx = st.pop();
      ans[idx] = i - idx;
    }
    st.push(i);
  }
  return ans;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(dailyTemperatures(t.slice(1, 1 + t[0])).join(" "));`,
  }),

  buildProblem({
    problemNumber: 46,
    title: "Next Greater Element I",
    difficulty: "easy",
    tags: "Stack",
    subTags: ["Hash Table", "Monotonic Stack"],
    description:
      "Given an array nums2 of n distinct integers and a subset array nums1 of m elements, for each element in nums1 find the next greater element to its right in nums2 (or -1 if none exists).\n\nInput Format:\nFirst line: integers m and n\nSecond line: m integers (nums1)\nThird line: n integers (nums2)\n\nOutput Format:\nm space-separated integers.",
    constraints: ["1 <= m <= n <= 1000"],
    hints: ["Compute next greater for every value in nums2 using a monotonic stack and store it in a hash map."],
    editorial: "Scan nums2 with a decreasing stack. Whenever x > st.top(), map[st.top()] = x. Then answer each query in nums1 in O(1).",
    timeComplexity: "O(n + m)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "3 4\n4 1 2\n1 3 4 2", output: "-1 3 -1", explanation: "For 4 -> -1, for 1 -> 3, for 2 -> -1." },
      { input: "2 4\n2 4\n1 2 3 4", output: "3 -1", explanation: "For 2 -> 3, for 4 -> -1." },
    ],
    hidden: [
      { input: "1 1\n5\n5", output: "-1" },
      { input: "3 5\n5 3 1\n1 2 3 4 5", output: "-1 4 2" },
      { input: "2 3\n10 20\n30 10 20", output: "20 -1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> nextGreaterElement(vector<int>& n1, vector<int>& n2) {
    // Write your code here
    return {};
}

int main() {
    int m, n; cin >> m >> n;
    vector<int> a(m), b(n);
    for (int i = 0; i < m; i++) cin >> a[i];
    for (int i = 0; i < n; i++) cin >> b[i];
    auto res = nextGreaterElement(a, b);
    for (int i = 0; i < m; i++) cout << res[i] << (i + 1 < m ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> nextGreaterElement(vector<int>& n1, vector<int>& n2) {
    unordered_map<int, int> ng;
    stack<int> st;
    for (int x : n2) {
        while (!st.empty() && x > st.top()) { ng[st.top()] = x; st.pop(); }
        st.push(x);
    }
    vector<int> res;
    for (int x : n1) res.push_back(ng.count(x) ? ng[x] : -1);
    return res;
}

int main() {
    int m, n; cin >> m >> n;
    vector<int> a(m), b(n);
    for (int i = 0; i < m; i++) cin >> a[i];
    for (int i = 0; i < n; i++) cin >> b[i];
    auto res = nextGreaterElement(a, b);
    for (int i = 0; i < m; i++) cout << res[i] << (i + 1 < m ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] nextGreaterElement(int[] n1, int[] n2) {
        // Write your code here
        return new int[n1.length];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt();
        int[] a = new int[m], b = new int[n];
        for (int i = 0; i < m; i++) a[i] = sc.nextInt();
        for (int i = 0; i < n; i++) b[i] = sc.nextInt();
        int[] res = nextGreaterElement(a, b);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < m; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] nextGreaterElement(int[] n1, int[] n2) {
        Map<Integer, Integer> ng = new HashMap<>();
        Deque<Integer> st = new ArrayDeque<>();
        for (int x : n2) {
            while (!st.isEmpty() && x > st.peek()) ng.put(st.pop(), x);
            st.push(x);
        }
        int[] res = new int[n1.length];
        for (int i = 0; i < n1.length; i++) res[i] = ng.getOrDefault(n1[i], -1);
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt();
        int[] a = new int[m], b = new int[n];
        for (int i = 0; i < m; i++) a[i] = sc.nextInt();
        for (int i = 0; i < n; i++) b[i] = sc.nextInt();
        int[] res = nextGreaterElement(a, b);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < m; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function nextGreaterElement(n1, n2) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const m = t[0], n = t[1];
console.log(nextGreaterElement(t.slice(2, 2 + m), t.slice(2 + m, 2 + m + n)).join(" "));`,
    jsSol: `const fs = require("fs");

function nextGreaterElement(n1, n2) {
  const ng = new Map(), st = [];
  for (const x of n2) {
    while (st.length && x > st[st.length - 1]) ng.set(st.pop(), x);
    st.push(x);
  }
  return n1.map(x => ng.has(x) ? ng.get(x) : -1);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const m = t[0], n = t[1];
console.log(nextGreaterElement(t.slice(2, 2 + m), t.slice(2 + m, 2 + m + n)).join(" "));`,
  }),

  buildProblem({
    problemNumber: 47,
    title: "Min Stack Operations",
    difficulty: "medium",
    tags: "Stack",
    subTags: ["Design"],
    description:
      "Simulate a stack that supports push x, pop, top, and getMin in O(1) time. Output the return value for every top and getMin operation.\n\nInput Format:\nFirst line: integer q (number of operations)\nNext q lines: one of 'push x', 'pop', 'top', 'getMin'\n\nOutput Format:\nOne line per 'top' or 'getMin' query.",
    constraints: ["1 <= q <= 3 * 10^4", "pop/top/getMin are always called on non-empty stacks."],
    hints: ["Store pairs (value, currentMinSoFar) or maintain a parallel min-stack."],
    editorial: "Each stack entry stores both its value and the minimum value in the stack at or below it, giving O(1) getMin.",
    timeComplexity: "O(1) per op",
    spaceComplexity: "O(n)",
    visible: [
      { input: "7\npush -2\npush 0\npush -3\ngetMin\npop\ntop\ngetMin", output: "-3\n0\n-2", explanation: "Min is -3, after pop top is 0 and min is -2." },
      { input: "4\npush 5\npush 3\ngetMin\ntop", output: "3\n3", explanation: "Both getMin and top return 3." },
    ],
    hidden: [
      { input: "5\npush 10\ntop\npush 2\ngetMin\npop", output: "10\n2" },
      { input: "6\npush 1\npush 1\npop\ngetMin\ntop\npop", output: "1\n1" },
      { input: "4\npush -100\ngetMin\ntop\npop", output: "-100\n-100" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int q; cin >> q;
    // Implement MinStack and process q commands
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int q; cin >> q;
    vector<pair<int,int>> st;
    while (q--) {
        string op; cin >> op;
        if (op == "push") {
            int x; cin >> x;
            int mn = st.empty() ? x : min(x, st.back().second);
            st.push_back({x, mn});
        } else if (op == "pop") st.pop_back();
        else if (op == "top") cout << st.back().first << "\\n";
        else if (op == "getMin") cout << st.back().second << "\\n";
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        // Implement MinStack and process q commands
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        Deque<int[]> st = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        while (q-- > 0) {
            String op = sc.next();
            if (op.equals("push")) {
                int x = sc.nextInt();
                int mn = st.isEmpty() ? x : Math.min(x, st.peek()[1]);
                st.push(new int[]{x, mn});
            } else if (op.equals("pop")) st.pop();
            else if (op.equals("top")) sb.append(st.peek()[0]).append("\\n");
            else if (op.equals("getMin")) sb.append(st.peek()[1]).append("\\n");
        }
        System.out.print(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const q = Number(lines[0]);
// Implement MinStack and process q commands`,
    jsSol: `const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const q = Number(lines[0]);
const st = [], out = [];
for (let i = 1; i <= q; i++) {
  const parts = lines[i].trim().split(/\\s+/);
  if (parts[0] === "push") {
    const x = Number(parts[1]);
    const mn = st.length ? Math.min(x, st[st.length - 1][1]) : x;
    st.push([x, mn]);
  } else if (parts[0] === "pop") st.pop();
  else if (parts[0] === "top") out.push(st[st.length - 1][0]);
  else if (parts[0] === "getMin") out.push(st[st.length - 1][1]);
}
console.log(out.join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 48,
    title: "Largest Rectangle in Histogram",
    difficulty: "hard",
    tags: "Stack",
    subTags: ["Monotonic Stack", "Array"],
    description:
      "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.\n\nInput Format:\nFirst line: integer n\nSecond line: n non-negative integers\n\nOutput Format:\nSingle integer representing maximum rectangle area.",
    constraints: ["1 <= n <= 10^5", "0 <= heights[i] <= 10^4"],
    hints: ["For each bar, we need the first smaller bar to its left and right.", "Use a monotonic increasing stack of indices; append a sentinel height 0 at the end."],
    editorial: "Maintain an increasing stack of bar indices. When a shorter bar arrives, pop taller bars and compute area = h * (i - leftBoundary - 1).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "6\n2 1 5 6 2 3", output: "10", explanation: "Bars of height 5 and 6 form a 5 * 2 = 10 rectangle." },
      { input: "2\n2 4", output: "4", explanation: "Single bar of height 4 gives area 4." },
    ],
    hidden: [
      { input: "1\n7", output: "7" },
      { input: "4\n3 3 3 3", output: "12" },
      { input: "5\n1 2 3 4 5", output: "9" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long largestRectangleArea(vector<int>& h) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    cout << largestRectangleArea(h) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long largestRectangleArea(vector<int>& h) {
    stack<int> st;
    long long best = 0;
    int n = h.size();
    for (int i = 0; i <= n; i++) {
        int cur = (i == n ? 0 : h[i]);
        while (!st.empty() && h[st.top()] >= cur) {
            int ht = h[st.top()]; st.pop();
            int w = st.empty() ? i : i - st.top() - 1;
            best = max(best, 1LL * ht * w);
        }
        st.push(i);
    }
    return best;
}

int main() {
    int n; cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    cout << largestRectangleArea(h) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long largestRectangleArea(int[] h) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        System.out.println(largestRectangleArea(h));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long largestRectangleArea(int[] h) {
        Deque<Integer> st = new ArrayDeque<>();
        long best = 0;
        int n = h.length;
        for (int i = 0; i <= n; i++) {
            int cur = (i == n ? 0 : h[i]);
            while (!st.isEmpty() && h[st.peek()] >= cur) {
                int ht = h[st.pop()];
                int w = st.isEmpty() ? i : i - st.peek() - 1;
                best = Math.max(best, (long) ht * w);
            }
            st.push(i);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        System.out.println(largestRectangleArea(h));
    }
}`,
    jsStart: `const fs = require("fs");

function largestRectangleArea(h) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(largestRectangleArea(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function largestRectangleArea(h) {
  const st = [];
  let best = 0;
  for (let i = 0; i <= h.length; i++) {
    const cur = i === h.length ? 0 : h[i];
    while (st.length && h[st[st.length - 1]] >= cur) {
      const ht = h[st.pop()];
      const w = st.length ? i - st[st.length - 1] - 1 : i;
      best = Math.max(best, ht * w);
    }
    st.push(i);
  }
  return best;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(largestRectangleArea(t.slice(1, 1 + t[0])));`,
  }),

  // ======================== 9. QUEUE (49-54) ========================
  buildProblem({
    problemNumber: 49,
    title: "Number of Recent Calls",
    difficulty: "easy",
    tags: "Queue",
    subTags: ["Sliding Window"],
    description:
      "Given n strictly increasing ping timestamps t[0..n-1], for each timestamp t[i] compute how many pings occurred in the inclusive range [t[i] - 3000, t[i]].\n\nInput Format:\nFirst line: integer n\nSecond line: n strictly increasing integers\n\nOutput Format:\nn space-separated integers.",
    constraints: ["1 <= n <= 10^4", "1 <= t[i] <= 10^9"],
    hints: ["Push each timestamp into a FIFO queue.", "Pop from front while front < t[i] - 3000, then record queue size."],
    editorial: "A queue naturally expires timestamps older than t - 3000 in amortized O(1) per ping.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "4\n1 100 3001 3002", output: "1 2 3 3", explanation: "At 3002, timestamp 1 expires leaving [100, 3001, 3002]." },
      { input: "3\n1 3000 6001", output: "1 2 1", explanation: "At 6001, 1 and 3000 have both expired." },
    ],
    hidden: [
      { input: "1\n500", output: "1" },
      { input: "5\n10 20 30 40 50", output: "1 2 3 4 5" },
      { input: "3\n1000 4000 4001", output: "1 2 2" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> recentCalls(vector<int>& times) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    auto res = recentCalls(t);
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> recentCalls(vector<int>& times) {
    queue<int> q;
    vector<int> res;
    for (int x : times) {
        q.push(x);
        while (q.front() < x - 3000) q.pop();
        res.push_back(q.size());
    }
    return res;
}

int main() {
    int n; cin >> n;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    auto res = recentCalls(t);
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] recentCalls(int[] times) {
        // Write your code here
        return new int[times.length];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = sc.nextInt();
        int[] res = recentCalls(t);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] recentCalls(int[] times) {
        Queue<Integer> q = new ArrayDeque<>();
        int[] res = new int[times.length];
        for (int i = 0; i < times.length; i++) {
            q.offer(times[i]);
            while (q.peek() < times[i] - 3000) q.poll();
            res[i] = q.size();
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = sc.nextInt();
        int[] res = recentCalls(t);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function recentCalls(times) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(recentCalls(t.slice(1, 1 + t[0])).join(" "));`,
    jsSol: `const fs = require("fs");

function recentCalls(times) {
  const q = [];
  let head = 0;
  return times.map((x) => {
    q.push(x);
    while (q[head] < x - 3000) head++;
    return q.length - head;
  });
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(recentCalls(t.slice(1, 1 + t[0])).join(" "));`,
  }),

  buildProblem({
    problemNumber: 50,
    title: "First Non-Repeating Character in Stream",
    difficulty: "medium",
    tags: "Queue",
    subTags: ["Hash Table", "String"],
    description:
      "Given a lowercase character stream s of length n, after each character is read, output the first non-repeating character seen so far, or '#' if all characters so far have repeated.\n\nInput Format:\nSingle string s.\n\nOutput Format:\nString of length n representing the answer at each step.",
    constraints: ["1 <= s.length <= 10^5"],
    hints: ["Push each character onto a queue and increment its frequency count.", "Pop from the front of the queue while freq[q.front()] > 1."],
    editorial: "Combine a 26-element frequency array with a FIFO queue of candidate unique characters. After pushing c, pop while freq[front] > 1.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "aabc", output: "a#bb", explanation: "'a' -> a, 'aa' -> #, 'aab' -> b, 'aabc' -> b." },
      { input: "zz", output: "z#", explanation: "Second 'z' repeats, leaving no unique char." },
    ],
    hidden: [
      { input: "abac", output: "aabb" },
      { input: "abcabc", output: "aaabc#" },
      { input: "x", output: "x" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

string firstNonRepeating(const string& s) {
    // Write your code here
    return "";
}

int main() {
    string s; cin >> s;
    cout << firstNonRepeating(s) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

string firstNonRepeating(const string& s) {
    int cnt[26] = {0};
    queue<char> q;
    string out;
    for (char c : s) {
        cnt[c - 'a']++;
        q.push(c);
        while (!q.empty() && cnt[q.front() - 'a'] > 1) q.pop();
        out += (q.empty() ? '#' : q.front());
    }
    return out;
}

int main() {
    string s; cin >> s;
    cout << firstNonRepeating(s) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static String firstNonRepeating(String s) {
        // Write your code here
        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(firstNonRepeating(sc.next()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static String firstNonRepeating(String s) {
        int[] cnt = new int[26];
        Queue<Character> q = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) {
            cnt[c - 'a']++;
            q.offer(c);
            while (!q.isEmpty() && cnt[q.peek() - 'a'] > 1) q.poll();
            sb.append(q.isEmpty() ? '#' : q.peek());
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(firstNonRepeating(sc.next()));
    }
}`,
    jsStart: `const fs = require("fs");

function firstNonRepeating(s) {
  // Write your code here
  return "";
}

console.log(firstNonRepeating(fs.readFileSync(0, "utf8").trim()));`,
    jsSol: `const fs = require("fs");

function firstNonRepeating(s) {
  const cnt = new Array(26).fill(0), q = [];
  let head = 0, out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    cnt[c.charCodeAt(0) - 97]++;
    q.push(c);
    while (head < q.length && cnt[q[head].charCodeAt(0) - 97] > 1) head++;
    out += head < q.length ? q[head] : "#";
  }
  return out;
}

console.log(firstNonRepeating(fs.readFileSync(0, "utf8").trim()));`,
  }),

  buildProblem({
    problemNumber: 51,
    title: "Circular Queue Simulation",
    difficulty: "medium",
    tags: "Queue",
    subTags: ["Design", "Array"],
    description:
      "Design a fixed-capacity circular queue of size k supporting enQueue x (prints true/false), deQueue (prints true/false), Front (value or -1), and Rear (value or -1).\n\nInput Format:\nFirst line: integers k and q\nNext q lines: command ('enQueue x', 'deQueue', 'Front', 'Rear')\n\nOutput Format:\nResult of each command on its own line.",
    constraints: ["1 <= k <= 1000", "1 <= q <= 5000"],
    hints: ["Track front index, current size, and capacity k; rear index is (front + size - 1) % k."],
    editorial: "Using an array of size k with head, count, and capacity avoids wasted sentinel slots and gives O(1) operations.",
    timeComplexity: "O(1) per op",
    spaceComplexity: "O(k)",
    visible: [
      { input: "3 6\nenQueue 1\nenQueue 2\nenQueue 3\nenQueue 4\nRear\ndeQueue", output: "true\ntrue\ntrue\nfalse\n3\ntrue", explanation: "4th enQueue fails because capacity is 3." },
      { input: "2 4\nFront\nenQueue 5\nFront\nRear", output: "-1\ntrue\n5\n5", explanation: "Empty queue returns -1 for Front." },
    ],
    hidden: [
      { input: "2 5\nenQueue 1\ndeQueue\ndeQueue\nenQueue 9\nFront", output: "true\ntrue\nfalse\ntrue\n9" },
      { input: "1 4\nenQueue 7\nenQueue 8\nRear\ndeQueue", output: "true\nfalse\n7\ntrue" },
      { input: "3 5\nenQueue 10\nenQueue 20\ndeQueue\nenQueue 30\nRear", output: "true\ntrue\ntrue\ntrue\n30" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int k, q; cin >> k >> q;
    // Simulate Circular Queue
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int k, q; cin >> k >> q;
    vector<int> buf(k);
    int head = 0, sz = 0;
    while (q--) {
        string op; cin >> op;
        if (op == "enQueue") {
            int x; cin >> x;
            if (sz == k) cout << "false\\n";
            else { buf[(head + sz) % k] = x; sz++; cout << "true\\n"; }
        } else if (op == "deQueue") {
            if (sz == 0) cout << "false\\n";
            else { head = (head + 1) % k; sz--; cout << "true\\n"; }
        } else if (op == "Front") {
            cout << (sz == 0 ? -1 : buf[head]) << "\\n";
        } else if (op == "Rear") {
            cout << (sz == 0 ? -1 : buf[(head + sz - 1) % k]) << "\\n";
        }
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt(), q = sc.nextInt();
        // Simulate Circular Queue
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt(), q = sc.nextInt();
        int[] buf = new int[k];
        int head = 0, sz = 0;
        StringBuilder sb = new StringBuilder();
        while (q-- > 0) {
            String op = sc.next();
            if (op.equals("enQueue")) {
                int x = sc.nextInt();
                if (sz == k) sb.append("false\\n");
                else { buf[(head + sz) % k] = x; sz++; sb.append("true\\n"); }
            } else if (op.equals("deQueue")) {
                if (sz == 0) sb.append("false\\n");
                else { head = (head + 1) % k; sz--; sb.append("true\\n"); }
            } else if (op.equals("Front")) {
                sb.append(sz == 0 ? -1 : buf[head]).append("\\n");
            } else if (op.equals("Rear")) {
                sb.append(sz == 0 ? -1 : buf[(head + sz - 1) % k]).append("\\n");
            }
        }
        System.out.print(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const [k, q] = lines[0].trim().split(/\\s+/).map(Number);
// Simulate Circular Queue`,
    jsSol: `const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const [k, q] = lines[0].trim().split(/\\s+/).map(Number);
const buf = new Array(k);
let head = 0, sz = 0;
const out = [];
for (let i = 1; i <= q; i++) {
  const parts = lines[i].trim().split(/\\s+/);
  if (parts[0] === "enQueue") {
    if (sz === k) out.push("false");
    else { buf[(head + sz) % k] = Number(parts[1]); sz++; out.push("true"); }
  } else if (parts[0] === "deQueue") {
    if (sz === 0) out.push("false");
    else { head = (head + 1) % k; sz--; out.push("true"); }
  } else if (parts[0] === "Front") out.push(sz === 0 ? -1 : buf[head]);
  else if (parts[0] === "Rear") out.push(sz === 0 ? -1 : buf[(head + sz - 1) % k]);
}
console.log(out.join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 52,
    title: "Time Needed to Buy Tickets",
    difficulty: "easy",
    tags: "Queue",
    subTags: ["Array"],
    description:
      "There are n people in a queue wanting tickets[i] tickets. Each second, the front person buys 1 ticket and goes to the back if they still need more. Return the time taken for person k (0-indexed) to finish buying all their tickets.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n positive integers\n\nOutput Format:\nSingle integer seconds.",
    constraints: ["1 <= n <= 1000", "1 <= tickets[i] <= 1000", "0 <= k < n"],
    hints: ["People before k buy at most tickets[k] times; people after k buy at most tickets[k] - 1 times."],
    editorial: "Each person i <= k contributes min(tickets[i], tickets[k]) seconds, and each person i > k contributes min(tickets[i], tickets[k] - 1) seconds.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "3 2\n2 3 2", output: "6", explanation: "Person 2 finishes at second 6." },
      { input: "4 0\n5 1 1 1", output: "8", explanation: "Person 0 needs 5 turns while others take 1 each." },
    ],
    hidden: [
      { input: "1 0\n10", output: "10" },
      { input: "4 2\n1 2 3 4", output: "8" },
      { input: "3 1\n4 2 4", output: "5" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int timeRequiredToBuy(vector<int>& tickets, int k) {
    // Write your code here
    return 0;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << timeRequiredToBuy(a, k) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int timeRequiredToBuy(vector<int>& tickets, int k) {
    int ans = 0;
    for (int i = 0; i < (int)tickets.size(); i++) {
        ans += min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1);
    }
    return ans;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << timeRequiredToBuy(a, k) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int timeRequiredToBuy(int[] tickets, int k) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(timeRequiredToBuy(a, k));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int timeRequiredToBuy(int[] tickets, int k) {
        int ans = 0;
        for (int i = 0; i < tickets.length; i++) {
            ans += Math.min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1);
        }
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(timeRequiredToBuy(a, k));
    }
}`,
    jsStart: `const fs = require("fs");

function timeRequiredToBuy(tickets, k) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(timeRequiredToBuy(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function timeRequiredToBuy(tickets, k) {
  let ans = 0;
  for (let i = 0; i < tickets.length; i++) {
    ans += Math.min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1);
  }
  return ans;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(timeRequiredToBuy(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 53,
    title: "Reveal Cards In Increasing Order",
    difficulty: "medium",
    tags: "Queue",
    subTags: ["Sorting"],
    description:
      "You have a deck of n unique integers. Repeatedly: (1) reveal & remove top card, (2) move next top card to bottom. Find the initial deck order so cards are revealed in increasing order.\n\nInput Format:\nFirst line: integer n\nSecond line: n unique integers\n\nOutput Format:\nn space-separated integers representing the initial deck order.",
    constraints: ["1 <= n <= 1000"],
    hints: ["Sort the card values ascending.", "Simulate the reveal process on a queue of indices 0..n-1 to determine where each sorted card goes."],
    editorial: "Place indices 0..n-1 in a queue, sort deck ascending, and for each card pop an index from the queue to assign it, then rotate the next index to the back.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "7\n17 13 11 2 3 5 7", output: "2 13 3 11 5 17 7", explanation: "Revealing with alternate rotation yields [2,3,5,7,11,13,17]." },
      { input: "2\n1 1000", output: "1 1000", explanation: "1 is revealed first, then 1000." },
    ],
    hidden: [
      { input: "1\n42", output: "42" },
      { input: "4\n10 20 30 40", output: "10 30 20 40" },
      { input: "5\n5 4 3 2 1", output: "1 5 2 4 3" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> deckRevealedIncreasing(vector<int>& deck) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<int> d(n);
    for (int i = 0; i < n; i++) cin >> d[i];
    auto res = deckRevealedIncreasing(d);
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> deckRevealedIncreasing(vector<int>& deck) {
    sort(deck.begin(), deck.end());
    int n = deck.size();
    queue<int> q;
    for (int i = 0; i < n; i++) q.push(i);
    vector<int> res(n);
    for (int card : deck) {
        res[q.front()] = card;
        q.pop();
        if (!q.empty()) { q.push(q.front()); q.pop(); }
    }
    return res;
}

int main() {
    int n; cin >> n;
    vector<int> d(n);
    for (int i = 0; i < n; i++) cin >> d[i];
    auto res = deckRevealedIncreasing(d);
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] deckRevealedIncreasing(int[] deck) {
        // Write your code here
        return deck;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = sc.nextInt();
        int[] res = deckRevealedIncreasing(d);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] deckRevealedIncreasing(int[] deck) {
        Arrays.sort(deck);
        int n = deck.length;
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) q.offer(i);
        int[] res = new int[n];
        for (int card : deck) {
            res[q.poll()] = card;
            if (!q.isEmpty()) q.offer(q.poll());
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = sc.nextInt();
        int[] res = deckRevealedIncreasing(d);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function deckRevealedIncreasing(deck) {
  // Write your code here
  return deck;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(deckRevealedIncreasing(t.slice(1, 1 + t[0])).join(" "));`,
    jsSol: `const fs = require("fs");

function deckRevealedIncreasing(deck) {
  deck.sort((a, b) => a - b);
  const n = deck.length, q = Array.from({ length: n }, (_, i) => i), res = new Array(n);
  let head = 0;
  for (const card of deck) {
    res[q[head++]] = card;
    if (head < q.length) q.push(q[head++]);
  }
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(deckRevealedIncreasing(t.slice(1, 1 + t[0])).join(" "));`,
  }),

  buildProblem({
    problemNumber: 54,
    title: "Jump Game VI",
    difficulty: "medium",
    tags: "Queue",
    subTags: ["Dynamic Programming", "Monotonic Deque"],
    description:
      "You are at index 0 of array nums and want to reach index n - 1. From index i you can jump to any index in [i + 1, min(n - 1, i + k)]. Your score is the sum of visited elements. Return the maximum score.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n space-separated integers\n\nOutput Format:\nSingle integer maximum score.",
    constraints: ["1 <= n, k <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: ["dp[i] = nums[i] + max(dp[j]) for j in [i - k, i - 1].", "Optimize the window max using a monotonic decreasing deque."],
    editorial: "Maintain a deque storing indices with decreasing dp values so dp[i] = nums[i] + dp[dq.front()] runs in O(n).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "6 2\n1 -1 -2 4 -7 3", output: "7", explanation: "Path 1 -> -1 -> 4 -> 3 has score 7." },
      { input: "4 2\n10 -5 -2 4", output: "12", explanation: "Path 10 -> -2 -> 4 has score 12." },
    ],
    hidden: [
      { input: "1 1\n-5", output: "-5" },
      { input: "5 3\n1 -5 -20 4 -1", output: "4" },
      { input: "4 1\n1 -2 3 -4", output: "-2" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long maxResult(vector<int>& nums, int k) {
    // Write your code here
    return 0;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << maxResult(a, k) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long maxResult(vector<int>& nums, int k) {
    int n = nums.size();
    vector<long long> dp(n);
    dp[0] = nums[0];
    deque<int> dq;
    dq.push_back(0);
    for (int i = 1; i < n; i++) {
        if (dq.front() < i - k) dq.pop_front();
        dp[i] = nums[i] + dp[dq.front()];
        while (!dq.empty() && dp[dq.back()] <= dp[i]) dq.pop_back();
        dq.push_back(i);
    }
    return dp[n - 1];
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << maxResult(a, k) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long maxResult(int[] nums, int k) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(maxResult(a, k));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long maxResult(int[] nums, int k) {
        int n = nums.length;
        long[] dp = new long[n];
        dp[0] = nums[0];
        Deque<Integer> dq = new ArrayDeque<>();
        dq.offerLast(0);
        for (int i = 1; i < n; i++) {
            if (dq.peekFirst() < i - k) dq.pollFirst();
            dp[i] = nums[i] + dp[dq.peekFirst()];
            while (!dq.isEmpty() && dp[dq.peekLast()] <= dp[i]) dq.pollLast();
            dq.offerLast(i);
        }
        return dp[n - 1];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(maxResult(a, k));
    }
}`,
    jsStart: `const fs = require("fs");

function maxResult(nums, k) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxResult(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function maxResult(nums, k) {
  const n = nums.length, dp = new Array(n), dq = [0];
  dp[0] = nums[0];
  let head = 0;
  for (let i = 1; i < n; i++) {
    if (dq[head] < i - k) head++;
    dp[i] = nums[i] + dp[dq[head]];
    while (head < dq.length && dp[dq[dq.length - 1]] <= dp[i]) dq.pop();
    dq.push(i);
  }
  return dp[n - 1];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxResult(t.slice(2, 2 + t[0]), t[1]));`,
  }),
];

module.exports = batch3;
