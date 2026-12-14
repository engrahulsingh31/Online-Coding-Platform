const { buildProblem } = require("../problemBuilder");

const batch4 = [
  // ======================== 10. TREES (55-60) ========================
  buildProblem({
    problemNumber: 55,
    title: "Maximum Depth of Binary Tree",
    difficulty: "easy",
    tags: "Trees",
    subTags: ["DFS", "BFS"],
    description:
      "Given the root of a binary tree in level-order format (using 'null' for missing nodes), return its maximum depth (number of nodes along the longest root-to-leaf path).\n\nInput Format:\nFirst line: integer n (number of level-order tokens)\nSecond line: n space-separated tokens (integers or 'null')\n\nOutput Format:\nSingle integer maximum depth.",
    constraints: ["0 <= n <= 10^4"],
    hints: ["Depth of empty tree is 0.", "Depth of node is 1 + max(maxDepth(left), maxDepth(right))."],
    editorial: "Recursive DFS computes 1 + max(depth(root.left), depth(root.right)) in O(n) time.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    visible: [
      { input: "7\n3 9 20 null null 15 7", output: "3", explanation: "Longest path 3->20->15 (or 7) has 3 nodes." },
      { input: "3\n1 null 2", output: "2", explanation: "Path 1->2 has depth 2." },
    ],
    hidden: [
      { input: "0", output: "0" },
      { input: "1\n1", output: "1" },
      { input: "7\n1 2 null 3 null 4 null", output: "4" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

int maxDepth(TreeNode* root) {
    // Write your code here
    return 0;
}

int main() {
    int n; if (!(cin >> n) || n == 0) { cout << 0 << "\\n"; return 0; }
    vector<string> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    if (t[0] == "null") { cout << 0 << "\\n"; return 0; }
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root);
    int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); }
        idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); }
        idx++;
    }
    cout << maxDepth(root) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}

int main() {
    int n; if (!(cin >> n) || n == 0) { cout << 0 << "\\n"; return 0; }
    vector<string> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    if (t[0] == "null") { cout << 0 << "\\n"; return 0; }
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root);
    int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); }
        idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); }
        idx++;
    }
    cout << maxDepth(root) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static int maxDepth(TreeNode root) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) { System.out.println(0); return; }
        int n = sc.nextInt();
        if (n == 0) { System.out.println(0); return; }
        String[] t = new String[n];
        for (int i = 0; i < n; i++) t[i] = sc.next();
        if (t[0].equals("null")) { System.out.println(0); return; }
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root);
        int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); }
            idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); }
            idx++;
        }
        System.out.println(maxDepth(root));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) { System.out.println(0); return; }
        int n = sc.nextInt();
        if (n == 0) { System.out.println(0); return; }
        String[] t = new String[n];
        for (int i = 0; i < n; i++) t[i] = sc.next();
        if (t[0].equals("null")) { System.out.println(0); return; }
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root);
        int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); }
            idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); }
            idx++;
        }
        System.out.println(maxDepth(root));
    }
}`,
    jsStart: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function maxDepth(root) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0] || 0);
if (n === 0 || t[1] === "null") console.log(0);
else {
  const root = new TreeNode(Number(t[1])), q = [root]; let idx = 2, h = 0;
  while (h < q.length && idx <= n) {
    const cur = q[h++];
    if (idx <= n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); }
    idx++;
    if (idx <= n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); }
    idx++;
  }
  console.log(maxDepth(root));
}`,
    jsSol: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0] || 0);
if (n === 0 || t[1] === "null") console.log(0);
else {
  const root = new TreeNode(Number(t[1])), q = [root]; let idx = 2, h = 0;
  while (h < q.length && idx <= n) {
    const cur = q[h++];
    if (idx <= n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); }
    idx++;
    if (idx <= n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); }
    idx++;
  }
  console.log(maxDepth(root));
}`,
  }),

  buildProblem({
    problemNumber: 56,
    title: "Invert Binary Tree",
    difficulty: "easy",
    tags: "Trees",
    subTags: ["DFS", "BFS"],
    description:
      "Given the root of a binary tree in level-order format, invert the tree (mirror left and right children at every node) and print its level-order values (skipping nulls, or EMPTY if empty).\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated tokens\n\nOutput Format:\nLevel-order non-null values of the inverted tree.",
    constraints: ["0 <= n <= 1000"],
    hints: ["Swap root.left and root.right, then recursively invert both subtrees."],
    editorial: "Recursively swap left and right child pointers for every node, then traverse level-order to output the mirrored tree.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "7\n4 2 7 1 3 6 9", output: "4 7 2 9 6 3 1", explanation: "Inverted tree level-order is 4, 7, 2, 9, 6, 3, 1." },
      { input: "3\n2 1 3", output: "2 3 1", explanation: "Children 1 and 3 swap places." },
    ],
    hidden: [
      { input: "0", output: "EMPTY" },
      { input: "1\n1", output: "1" },
      { input: "3\n1 2 null", output: "1 2" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

TreeNode* invertTree(TreeNode* root) {
    // Write your code here
    return root;
}

int main() {
    int n; if (!(cin >> n) || n == 0) { cout << "EMPTY\\n"; return 0; }
    vector<string> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    if (t[0] == "null") { cout << "EMPTY\\n"; return 0; }
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root);
    int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); }
        idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); }
        idx++;
    }
    root = invertTree(root);
    queue<TreeNode*> outQ; outQ.push(root);
    vector<int> vals;
    while (!outQ.empty()) {
        TreeNode* cur = outQ.front(); outQ.pop();
        vals.push_back(cur->val);
        if (cur->left) outQ.push(cur->left);
        if (cur->right) outQ.push(cur->right);
    }
    for (int i = 0; i < (int)vals.size(); i++) cout << vals[i] << (i + 1 < (int)vals.size() ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

TreeNode* invertTree(TreeNode* root) {
    if (!root) return nullptr;
    swap(root->left, root->right);
    invertTree(root->left);
    invertTree(root->right);
    return root;
}

int main() {
    int n; if (!(cin >> n) || n == 0) { cout << "EMPTY\\n"; return 0; }
    vector<string> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    if (t[0] == "null") { cout << "EMPTY\\n"; return 0; }
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root);
    int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); }
        idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); }
        idx++;
    }
    root = invertTree(root);
    queue<TreeNode*> outQ; outQ.push(root);
    vector<int> vals;
    while (!outQ.empty()) {
        TreeNode* cur = outQ.front(); outQ.pop();
        vals.push_back(cur->val);
        if (cur->left) outQ.push(cur->left);
        if (cur->right) outQ.push(cur->right);
    }
    for (int i = 0; i < (int)vals.size(); i++) cout << vals[i] << (i + 1 < (int)vals.size() ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static TreeNode invertTree(TreeNode root) {
        // Write your code here
        return root;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) { System.out.println("EMPTY"); return; }
        int n = sc.nextInt();
        if (n == 0) { System.out.println("EMPTY"); return; }
        String[] t = new String[n];
        for (int i = 0; i < n; i++) t[i] = sc.next();
        if (t[0].equals("null")) { System.out.println("EMPTY"); return; }
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root);
        int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); }
            idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); }
            idx++;
        }
        root = invertTree(root);
        Queue<TreeNode> oq = new ArrayDeque<>(); oq.offer(root);
        StringBuilder sb = new StringBuilder();
        while (!oq.isEmpty()) {
            TreeNode cur = oq.poll();
            if (sb.length() > 0) sb.append(" ");
            sb.append(cur.val);
            if (cur.left != null) oq.offer(cur.left);
            if (cur.right != null) oq.offer(cur.right);
        }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode tmp = root.left; root.left = invertTree(root.right); root.right = invertTree(tmp);
        return root;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) { System.out.println("EMPTY"); return; }
        int n = sc.nextInt();
        if (n == 0) { System.out.println("EMPTY"); return; }
        String[] t = new String[n];
        for (int i = 0; i < n; i++) t[i] = sc.next();
        if (t[0].equals("null")) { System.out.println("EMPTY"); return; }
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root);
        int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); }
            idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); }
            idx++;
        }
        root = invertTree(root);
        Queue<TreeNode> oq = new ArrayDeque<>(); oq.offer(root);
        StringBuilder sb = new StringBuilder();
        while (!oq.isEmpty()) {
            TreeNode cur = oq.poll();
            if (sb.length() > 0) sb.append(" ");
            sb.append(cur.val);
            if (cur.left != null) oq.offer(cur.left);
            if (cur.right != null) oq.offer(cur.right);
        }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function invertTree(root) {
  // Write your code here
  return root;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0] || 0);
if (n === 0 || t[1] === "null") console.log("EMPTY");
else {
  const root = new TreeNode(Number(t[1])), q = [root]; let idx = 2, h = 0;
  while (h < q.length && idx <= n) {
    const cur = q[h++];
    if (idx <= n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); }
    idx++;
    if (idx <= n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); }
    idx++;
  }
  const r = invertTree(root), oq = [r], out = []; let oh = 0;
  while (oh < oq.length) {
    const cur = oq[oh++];
    out.push(cur.val);
    if (cur.left) oq.push(cur.left);
    if (cur.right) oq.push(cur.right);
  }
  console.log(out.join(" "));
}`,
    jsSol: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0] || 0);
if (n === 0 || t[1] === "null") console.log("EMPTY");
else {
  const root = new TreeNode(Number(t[1])), q = [root]; let idx = 2, h = 0;
  while (h < q.length && idx <= n) {
    const cur = q[h++];
    if (idx <= n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); }
    idx++;
    if (idx <= n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); }
    idx++;
  }
  const r = invertTree(root), oq = [r], out = []; let oh = 0;
  while (oh < oq.length) {
    const cur = oq[oh++];
    out.push(cur.val);
    if (cur.left) oq.push(cur.left);
    if (cur.right) oq.push(cur.right);
  }
  console.log(out.join(" "));
}`,
  }),

  buildProblem({
    problemNumber: 57,
    title: "Same Tree",
    difficulty: "easy",
    tags: "Trees",
    subTags: ["DFS"],
    description:
      "Given the roots of two binary trees p and q in level-order format, check whether they are structurally identical with the same node values.\n\nInput Format:\nLine 1: integer n1\nLine 2: n1 tokens (if n1 > 0)\nLine 3: integer n2\nLine 4: n2 tokens (if n2 > 0)\n\nOutput Format:\ntrue or false",
    constraints: ["0 <= n1, n2 <= 1000"],
    hints: ["Two trees are identical if both are null, or both are non-null with p.val == q.val and identical left and right subtrees."],
    editorial: "Recursive DFS checks base cases (both null -> true, one null -> false, values differ -> false) and recurses on left and right pairs.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    visible: [
      { input: "3\n1 2 3\n3\n1 2 3", output: "true", explanation: "Both trees are identical." },
      { input: "2\n1 2\n3\n1 null 2", output: "false", explanation: "2 is left child in first tree, right child in second." },
    ],
    hidden: [
      { input: "0\n0", output: "true" },
      { input: "3\n1 2 1\n3\n1 1 2", output: "false" },
      { input: "1\n5\n1\n5", output: "true" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

bool isSameTree(TreeNode* p, TreeNode* q) {
    // Write your code here
    return false;
}

TreeNode* buildTree() {
    int n; if (!(cin >> n) || n == 0) return nullptr;
    vector<string> t(n); for (int i = 0; i < n; i++) cin >> t[i];
    if (t[0] == "null") return nullptr;
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root); int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); } idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); } idx++;
    }
    return root;
}

int main() {
    TreeNode *p = buildTree(), *q = buildTree();
    cout << (isSameTree(p, q) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

bool isSameTree(TreeNode* p, TreeNode* q) {
    if (!p && !q) return true;
    if (!p || !q || p->val != q->val) return false;
    return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);
}

TreeNode* buildTree() {
    int n; if (!(cin >> n) || n == 0) return nullptr;
    vector<string> t(n); for (int i = 0; i < n; i++) cin >> t[i];
    if (t[0] == "null") return nullptr;
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root); int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); } idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); } idx++;
    }
    return root;
}

int main() {
    TreeNode *p = buildTree(), *q = buildTree();
    cout << (isSameTree(p, q) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static boolean isSameTree(TreeNode p, TreeNode q) {
        // Write your code here
        return false;
    }

    static TreeNode build(Scanner sc) {
        if (!sc.hasNextInt()) return null;
        int n = sc.nextInt(); if (n == 0) return null;
        String[] t = new String[n]; for (int i = 0; i < n; i++) t[i] = sc.next();
        if (t[0].equals("null")) return null;
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root); int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); } idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); } idx++;
        }
        return root;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isSameTree(build(sc), build(sc)) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null || p.val != q.val) return false;
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }

    static TreeNode build(Scanner sc) {
        if (!sc.hasNextInt()) return null;
        int n = sc.nextInt(); if (n == 0) return null;
        String[] t = new String[n]; for (int i = 0; i < n; i++) t[i] = sc.next();
        if (t[0].equals("null")) return null;
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root); int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); } idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); } idx++;
        }
        return root;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isSameTree(build(sc), build(sc)) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function isSameTree(p, q) {
  // Write your code here
  return false;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
let pos = 0;
function build() {
  const n = Number(t[pos++] || 0);
  if (n === 0) return null;
  const arr = t.slice(pos, pos + n); pos += n;
  if (arr[0] === "null") return null;
  const root = new TreeNode(Number(arr[0])), q = [root]; let idx = 1, h = 0;
  while (h < q.length && idx < n) {
    const cur = q[h++];
    if (idx < n && arr[idx] !== "null") { cur.left = new TreeNode(Number(arr[idx])); q.push(cur.left); } idx++;
    if (idx < n && arr[idx] !== "null") { cur.right = new TreeNode(Number(arr[idx])); q.push(cur.right); } idx++;
  }
  return root;
}
console.log(isSameTree(build(), build()) ? "true" : "false");`,
    jsSol: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function isSameTree(p, q) {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
let pos = 0;
function build() {
  const n = Number(t[pos++] || 0);
  if (n === 0) return null;
  const arr = t.slice(pos, pos + n); pos += n;
  if (arr[0] === "null") return null;
  const root = new TreeNode(Number(arr[0])), q = [root]; let idx = 1, h = 0;
  while (h < q.length && idx < n) {
    const cur = q[h++];
    if (idx < n && arr[idx] !== "null") { cur.left = new TreeNode(Number(arr[idx])); q.push(cur.left); } idx++;
    if (idx < n && arr[idx] !== "null") { cur.right = new TreeNode(Number(arr[idx])); q.push(cur.right); } idx++;
  }
  return root;
}
console.log(isSameTree(build(), build()) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 58,
    title: "Binary Tree Level Order Traversal",
    difficulty: "medium",
    tags: "Trees",
    subTags: ["BFS", "Queue"],
    description:
      "Given a binary tree in level-order format, output its level-order traversal level by level (one line per level, or EMPTY if empty).\n\nInput Format:\nFirst line: integer n\nSecond line: n tokens\n\nOutput Format:\nOne line per depth level with space-separated values.",
    constraints: ["0 <= n <= 2000"],
    hints: ["Use BFS with a queue and process `size = q.size()` nodes per level."],
    editorial: "Standard BFS processes one level at a time using the queue length snapshot at the start of each level.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "7\n3 9 20 null null 15 7", output: "3\n9 20\n15 7", explanation: "3 levels: [3], [9,20], [15,7]." },
      { input: "1\n1", output: "1", explanation: "Single level [1]." },
    ],
    hidden: [
      { input: "0", output: "EMPTY" },
      { input: "5\n1 2 null 3 null", output: "1\n2\n3" },
      { input: "7\n1 2 3 4 5 6 7", output: "1\n2 3\n4 5 6 7" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

vector<vector<int>> levelOrder(TreeNode* root) {
    // Write your code here
    return {};
}

int main() {
    int n; if (!(cin >> n) || n == 0) { cout << "EMPTY\\n"; return 0; }
    vector<string> t(n); for (int i = 0; i < n; i++) cin >> t[i];
    if (t[0] == "null") { cout << "EMPTY\\n"; return 0; }
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root); int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); } idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); } idx++;
    }
    auto res = levelOrder(root);
    for (auto &lvl : res) {
        for (int i = 0; i < (int)lvl.size(); i++) cout << lvl[i] << (i + 1 < (int)lvl.size() ? " " : "");
        cout << "\\n";
    }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

vector<vector<int>> levelOrder(TreeNode* root) {
    if (!root) return {};
    vector<vector<int>> res;
    queue<TreeNode*> q; q.push(root);
    while (!q.empty()) {
        int sz = q.size();
        vector<int> lvl;
        while (sz--) {
            TreeNode* cur = q.front(); q.pop();
            lvl.push_back(cur->val);
            if (cur->left) q.push(cur->left);
            if (cur->right) q.push(cur->right);
        }
        res.push_back(move(lvl));
    }
    return res;
}

int main() {
    int n; if (!(cin >> n) || n == 0) { cout << "EMPTY\\n"; return 0; }
    vector<string> t(n); for (int i = 0; i < n; i++) cin >> t[i];
    if (t[0] == "null") { cout << "EMPTY\\n"; return 0; }
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root); int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); } idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); } idx++;
    }
    auto res = levelOrder(root);
    for (auto &lvl : res) {
        for (int i = 0; i < (int)lvl.size(); i++) cout << lvl[i] << (i + 1 < (int)lvl.size() ? " " : "");
        cout << "\\n";
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static List<List<Integer>> levelOrder(TreeNode root) {
        // Write your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) { System.out.println("EMPTY"); return; }
        int n = sc.nextInt(); if (n == 0) { System.out.println("EMPTY"); return; }
        String[] t = new String[n]; for (int i = 0; i < n; i++) t[i] = sc.next();
        if (t[0].equals("null")) { System.out.println("EMPTY"); return; }
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root); int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); } idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); } idx++;
        }
        for (var lvl : levelOrder(root)) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < lvl.size(); i++) { if (i > 0) sb.append(" "); sb.append(lvl.get(i)); }
            System.out.println(sb.toString());
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root);
        while (!q.isEmpty()) {
            int sz = q.size();
            List<Integer> lvl = new ArrayList<>();
            while (sz-- > 0) {
                TreeNode cur = q.poll();
                lvl.add(cur.val);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            res.add(lvl);
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) { System.out.println("EMPTY"); return; }
        int n = sc.nextInt(); if (n == 0) { System.out.println("EMPTY"); return; }
        String[] t = new String[n]; for (int i = 0; i < n; i++) t[i] = sc.next();
        if (t[0].equals("null")) { System.out.println("EMPTY"); return; }
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root); int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); } idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); } idx++;
        }
        for (var lvl : levelOrder(root)) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < lvl.size(); i++) { if (i > 0) sb.append(" "); sb.append(lvl.get(i)); }
            System.out.println(sb.toString());
        }
    }
}`,
    jsStart: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function levelOrder(root) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0] || 0);
if (n === 0 || t[1] === "null") console.log("EMPTY");
else {
  const root = new TreeNode(Number(t[1])), q = [root]; let idx = 2, h = 0;
  while (h < q.length && idx <= n) {
    const cur = q[h++];
    if (idx <= n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); } idx++;
    if (idx <= n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); } idx++;
  }
  console.log(levelOrder(root).map(l => l.join(" ")).join("\\n"));
}`,
    jsSol: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function levelOrder(root) {
  if (!root) return [];
  const res = [], q = [root];
  let h = 0;
  while (h < q.length) {
    const sz = q.length - h, lvl = [];
    for (let i = 0; i < sz; i++) {
      const cur = q[h++];
      lvl.push(cur.val);
      if (cur.left) q.push(cur.left);
      if (cur.right) q.push(cur.right);
    }
    res.push(lvl);
  }
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0] || 0);
if (n === 0 || t[1] === "null") console.log("EMPTY");
else {
  const root = new TreeNode(Number(t[1])), q = [root]; let idx = 2, h = 0;
  while (h < q.length && idx <= n) {
    const cur = q[h++];
    if (idx <= n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); } idx++;
    if (idx <= n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); } idx++;
  }
  console.log(levelOrder(root).map(l => l.join(" ")).join("\\n"));
}`,
  }),

  buildProblem({
    problemNumber: 59,
    title: "Validate Binary Search Tree",
    difficulty: "medium",
    tags: "Trees",
    subTags: ["BST", "DFS"],
    description:
      "Given a binary tree in level-order format, determine if it is a valid Binary Search Tree (strictly less on left subtree, strictly greater on right subtree).\n\nInput Format:\nFirst line: integer n\nSecond line: n tokens\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= n <= 10^4", "-2^31 <= Node.val <= 2^31 - 1"],
    hints: ["Pass valid (low, high) range bounds down the recursion using 64-bit bounds."],
    editorial: "Validate each node strictly lies in (minVal, maxVal), narrowing maxVal to node.val for left child and minVal to node.val for right child.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    visible: [
      { input: "3\n2 1 3", output: "true", explanation: "1 < 2 < 3 forms a valid BST." },
      { input: "7\n5 1 4 null null 3 6", output: "false", explanation: "Right child 4 is less than root 5." },
    ],
    hidden: [
      { input: "1\n1", output: "true" },
      { input: "7\n5 4 6 null null 3 7", output: "false" },
      { input: "3\n2 2 2", output: "false" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { long long val; TreeNode *left, *right; TreeNode(long long x): val(x), left(nullptr), right(nullptr) {} };

bool isValidBST(TreeNode* root) {
    // Write your code here
    return false;
}

int main() {
    int n; cin >> n;
    vector<string> t(n); for (int i = 0; i < n; i++) cin >> t[i];
    TreeNode* root = new TreeNode(stoll(t[0]));
    queue<TreeNode*> q; q.push(root); int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoll(t[idx])); q.push(cur->left); } idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoll(t[idx])); q.push(cur->right); } idx++;
    }
    cout << (isValidBST(root) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { long long val; TreeNode *left, *right; TreeNode(long long x): val(x), left(nullptr), right(nullptr) {} };

bool check(TreeNode* node, long long lo, long long hi) {
    if (!node) return true;
    if (node->val <= lo || node->val >= hi) return false;
    return check(node->left, lo, node->val) && check(node->right, node->val, hi);
}
bool isValidBST(TreeNode* root) {
    return check(root, LLONG_MIN, LLONG_MAX);
}

int main() {
    int n; cin >> n;
    vector<string> t(n); for (int i = 0; i < n; i++) cin >> t[i];
    TreeNode* root = new TreeNode(stoll(t[0]));
    queue<TreeNode*> q; q.push(root); int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoll(t[idx])); q.push(cur->left); } idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoll(t[idx])); q.push(cur->right); } idx++;
    }
    cout << (isValidBST(root) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class TreeNode { long val; TreeNode left, right; TreeNode(long v){val=v;} }
    public static boolean isValidBST(TreeNode root) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] t = new String[n]; for (int i = 0; i < n; i++) t[i] = sc.next();
        TreeNode root = new TreeNode(Long.parseLong(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root); int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Long.parseLong(t[idx])); q.offer(cur.left); } idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Long.parseLong(t[idx])); q.offer(cur.right); } idx++;
        }
        System.out.println(isValidBST(root) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class TreeNode { long val; TreeNode left, right; TreeNode(long v){val=v;} }
    static boolean check(TreeNode node, long lo, long hi) {
        if (node == null) return true;
        if (node.val <= lo || node.val >= hi) return false;
        return check(node.left, lo, node.val) && check(node.right, node.val, hi);
    }
    public static boolean isValidBST(TreeNode root) {
        return check(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] t = new String[n]; for (int i = 0; i < n; i++) t[i] = sc.next();
        TreeNode root = new TreeNode(Long.parseLong(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root); int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Long.parseLong(t[idx])); q.offer(cur.left); } idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Long.parseLong(t[idx])); q.offer(cur.right); } idx++;
        }
        System.out.println(isValidBST(root) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function isValidBST(root) {
  // Write your code here
  return false;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]);
const root = new TreeNode(Number(t[1])), q = [root]; let idx = 2, h = 0;
while (h < q.length && idx <= n) {
  const cur = q[h++];
  if (idx <= n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); } idx++;
  if (idx <= n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); } idx++;
}
console.log(isValidBST(root) ? "true" : "false");`,
    jsSol: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function isValidBST(root, lo = -Infinity, hi = Infinity) {
  if (!root) return true;
  if (root.val <= lo || root.val >= hi) return false;
  return isValidBST(root.left, lo, root.val) && isValidBST(root.right, root.val, hi);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]);
const root = new TreeNode(Number(t[1])), q = [root]; let idx = 2, h = 0;
while (h < q.length && idx <= n) {
  const cur = q[h++];
  if (idx <= n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); } idx++;
  if (idx <= n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); } idx++;
}
console.log(isValidBST(root) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 60,
    title: "Lowest Common Ancestor in BST",
    difficulty: "medium",
    tags: "Trees",
    subTags: ["BST"],
    description:
      "Given a Binary Search Tree in level-order format and two distinct node values p and q existing in the BST, find the value of their Lowest Common Ancestor (LCA).\n\nInput Format:\nFirst line: integers n, p, q\nSecond line: n level-order tokens\n\nOutput Format:\nSingle integer LCA value.",
    constraints: ["2 <= n <= 10^4", "All node values are unique."],
    hints: ["If both p and q are smaller than root.val, go left.", "If both are larger, go right; otherwise current node is the split point (LCA)."],
    editorial: "Walk down from the root using BST ordering in O(h) time and O(1) space until p and q diverge or match current node.",
    timeComplexity: "O(h)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "11 2 8\n6 2 8 0 4 7 9 null null 3 5", output: "6", explanation: "LCA of 2 and 8 is root 6." },
      { input: "11 2 4\n6 2 8 0 4 7 9 null null 3 5", output: "2", explanation: "2 is an ancestor of 4, so LCA is 2." },
    ],
    hidden: [
      { input: "3 1 3\n2 1 3", output: "2" },
      { input: "11 3 5\n6 2 8 0 4 7 9 null null 3 5", output: "4" },
      { input: "2 1 2\n2 1 null", output: "2" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

int lowestCommonAncestor(TreeNode* root, int p, int q) {
    // Write your code here
    return root->val;
}

int main() {
    int n, p, qv; cin >> n >> p >> qv;
    vector<string> t(n); for (int i = 0; i < n; i++) cin >> t[i];
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root); int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); } idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); } idx++;
    }
    cout << lowestCommonAncestor(root, p, qv) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;
struct TreeNode { int val; TreeNode *left, *right; TreeNode(int x): val(x), left(nullptr), right(nullptr) {} };

int lowestCommonAncestor(TreeNode* root, int p, int q) {
    while (root) {
        if (p < root->val && q < root->val) root = root->left;
        else if (p > root->val && q > root->val) root = root->right;
        else return root->val;
    }
    return -1;
}

int main() {
    int n, p, qv; cin >> n >> p >> qv;
    vector<string> t(n); for (int i = 0; i < n; i++) cin >> t[i];
    TreeNode* root = new TreeNode(stoi(t[0]));
    queue<TreeNode*> q; q.push(root); int idx = 1;
    while (!q.empty() && idx < n) {
        TreeNode* cur = q.front(); q.pop();
        if (idx < n && t[idx] != "null") { cur->left = new TreeNode(stoi(t[idx])); q.push(cur->left); } idx++;
        if (idx < n && t[idx] != "null") { cur->right = new TreeNode(stoi(t[idx])); q.push(cur->right); } idx++;
    }
    cout << lowestCommonAncestor(root, p, qv) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static int lowestCommonAncestor(TreeNode root, int p, int q) {
        // Write your code here
        return root.val;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), p = sc.nextInt(), qv = sc.nextInt();
        String[] t = new String[n]; for (int i = 0; i < n; i++) t[i] = sc.next();
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root); int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); } idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); } idx++;
        }
        System.out.println(lowestCommonAncestor(root, p, qv));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v){val=v;} }
    public static int lowestCommonAncestor(TreeNode root, int p, int q) {
        while (root != null) {
            if (p < root.val && q < root.val) root = root.left;
            else if (p > root.val && q > root.val) root = root.right;
            else return root.val;
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), p = sc.nextInt(), qv = sc.nextInt();
        String[] t = new String[n]; for (int i = 0; i < n; i++) t[i] = sc.next();
        TreeNode root = new TreeNode(Integer.parseInt(t[0]));
        Queue<TreeNode> q = new ArrayDeque<>(); q.offer(root); int idx = 1;
        while (!q.isEmpty() && idx < n) {
            TreeNode cur = q.poll();
            if (idx < n && !t[idx].equals("null")) { cur.left = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.left); } idx++;
            if (idx < n && !t[idx].equals("null")) { cur.right = new TreeNode(Integer.parseInt(t[idx])); q.offer(cur.right); } idx++;
        }
        System.out.println(lowestCommonAncestor(root, p, qv));
    }
}`,
    jsStart: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function lowestCommonAncestor(root, p, q) {
  // Write your code here
  return root.val;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]), p = Number(t[1]), qv = Number(t[2]);
const root = new TreeNode(Number(t[3])), q = [root]; let idx = 4, h = 0;
while (h < q.length && idx < 3 + n) {
  const cur = q[h++];
  if (idx < 3 + n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); } idx++;
  if (idx < 3 + n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); } idx++;
}
console.log(lowestCommonAncestor(root, p, qv));`,
    jsSol: `const fs = require("fs");
class TreeNode { constructor(val, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }

function lowestCommonAncestor(root, p, q) {
  while (root) {
    if (p < root.val && q < root.val) root = root.left;
    else if (p > root.val && q > root.val) root = root.right;
    else return root.val;
  }
  return -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const n = Number(t[0]), p = Number(t[1]), qv = Number(t[2]);
const root = new TreeNode(Number(t[3])), q = [root]; let idx = 4, h = 0;
while (h < q.length && idx < 3 + n) {
  const cur = q[h++];
  if (idx < 3 + n && t[idx] !== "null") { cur.left = new TreeNode(Number(t[idx])); q.push(cur.left); } idx++;
  if (idx < 3 + n && t[idx] !== "null") { cur.right = new TreeNode(Number(t[idx])); q.push(cur.right); } idx++;
}
console.log(lowestCommonAncestor(root, p, qv));`,
  }),

  // ======================== 11. HEAPS (61-66) ========================
  buildProblem({
    problemNumber: 61,
    title: "Kth Largest Element in an Array",
    difficulty: "medium",
    tags: "Heaps",
    subTags: ["Sorting", "Quickselect"],
    description:
      "Given an integer array nums and an integer k, return the kth largest element in the array.\n\nInput Format:\nFirst line: integers n and k\nSecond line: n space-separated integers\n\nOutput Format:\nSingle integer (kth largest element).",
    constraints: ["1 <= k <= n <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: ["Maintain a min-heap of size k; the root is the kth largest."],
    editorial: "Push elements into a min-heap and pop whenever size exceeds k. The top element after processing all elements is the kth largest in O(n log k).",
    timeComplexity: "O(n log k)",
    spaceComplexity: "O(k)",
    visible: [
      { input: "6 2\n3 2 1 5 6 4", output: "5", explanation: "Sorted descending: [6,5,4,3,2,1], 2nd largest is 5." },
      { input: "9 4\n3 2 3 1 2 4 5 5 6", output: "4", explanation: "4th largest element is 4." },
    ],
    hidden: [
      { input: "1 1\n10", output: "10" },
      { input: "5 5\n-1 -2 -3 -4 -5", output: "-5" },
      { input: "4 1\n7 7 7 7", output: "7" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int findKthLargest(vector<int>& nums, int k) {
    // Write your code here
    return 0;
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << findKthLargest(a, k) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int x : nums) {
        pq.push(x);
        if ((int)pq.size() > k) pq.pop();
    }
    return pq.top();
}

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << findKthLargest(a, k) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int findKthLargest(int[] nums, int k) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(findKthLargest(a, k));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int x : nums) {
            pq.offer(x);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(findKthLargest(a, k));
    }
}`,
    jsStart: `const fs = require("fs");

function findKthLargest(nums, k) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(findKthLargest(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function findKthLargest(nums, k) {
  const heap = [];
  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < heap.length && heap[l] < heap[s]) s = l;
        if (r < heap.length && heap[r] < heap[s]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };
  for (const x of nums) { push(x); if (heap.length > k) pop(); }
  return heap[0];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(findKthLargest(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 62,
    title: "Last Stone Weight",
    difficulty: "easy",
    tags: "Heaps",
    subTags: ["Simulation"],
    description:
      "You have n stones with weights. Each turn, smash the two heaviest stones x <= y: if x == y both vanish; else stone of weight y - x remains. Return the weight of the last remaining stone (or 0 if none).\n\nInput Format:\nFirst line: integer n\nSecond line: n positive integers\n\nOutput Format:\nSingle integer remaining weight.",
    constraints: ["1 <= n <= 1000", "1 <= stones[i] <= 1000"],
    hints: ["Use a max-heap to repeatedly extract the two largest stones."],
    editorial: "Insert all weights into a max-heap. While size > 1, pop y then x; if y != x push y - x.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "6\n2 7 4 1 8 1", output: "1", explanation: "7&8->1, 2&4->2, 1&2->1, 1&1->0, last is 1." },
      { input: "1\n1", output: "1", explanation: "Single stone remains." },
    ],
    hidden: [
      { input: "2\n5 5", output: "0" },
      { input: "4\n10 4 2 10", output: "2" },
      { input: "3\n3 7 2", output: "2" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int lastStoneWeight(vector<int>& stones) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << lastStoneWeight(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int lastStoneWeight(vector<int>& stones) {
    priority_queue<int> pq(stones.begin(), stones.end());
    while (pq.size() > 1) {
        int y = pq.top(); pq.pop();
        int x = pq.top(); pq.pop();
        if (y != x) pq.push(y - x);
    }
    return pq.empty() ? 0 : pq.top();
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << lastStoneWeight(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int lastStoneWeight(int[] stones) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(lastStoneWeight(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : stones) pq.offer(s);
        while (pq.size() > 1) {
            int y = pq.poll(), x = pq.poll();
            if (y != x) pq.offer(y - x);
        }
        return pq.isEmpty() ? 0 : pq.poll();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(lastStoneWeight(a));
    }
}`,
    jsStart: `const fs = require("fs");

function lastStoneWeight(stones) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(lastStoneWeight(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function lastStoneWeight(stones) {
  const a = [...stones].sort((x, y) => x - y);
  while (a.length > 1) {
    const y = a.pop(), x = a.pop();
    if (y !== x) {
      const diff = y - x;
      let idx = a.findIndex(v => v >= diff);
      if (idx === -1) a.push(diff);
      else a.splice(idx, 0, diff);
    }
  }
  return a.length ? a[0] : 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(lastStoneWeight(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 63,
    title: "K Closest Points to Origin",
    difficulty: "medium",
    tags: "Heaps",
    subTags: ["Sorting", "Geometry"],
    description:
      "Given n points (x, y) on the 2D plane and an integer k, find the k closest points to the origin (0, 0). Output the k points sorted by distance ascending (tie-break by x then y).\n\nInput Format:\nFirst line: integers n and k\nNext n lines: x y\n\nOutput Format:\nk lines each containing x y.",
    constraints: ["1 <= k <= n <= 10^4", "All squared distances are distinct or ordered deterministically."],
    hints: ["Keep a max-heap of size k keyed by x^2 + y^2."],
    editorial: "Use a max-heap of size k storing (distSq, x, y). Pop whenever heap size > k, then sort the k survivors for output.",
    timeComplexity: "O(n log k)",
    spaceComplexity: "O(k)",
    visible: [
      { input: "2 1\n1 3\n-2 2", output: "-2 2", explanation: "(-2)^2+2^2 = 8 < 1^2+3^2 = 10." },
      { input: "3 2\n3 3\n5 -1\n-2 4", output: "3 3\n-2 4", explanation: "Distances squared: 18, 26, 20; closest two are (3,3) and (-2,4)." },
    ],
    hidden: [
      { input: "1 1\n0 5", output: "0 5" },
      { input: "4 2\n1 1\n2 2\n3 3\n0 1", output: "0 1\n1 1" },
      { input: "3 3\n2 0\n0 1\n-1 -1", output: "0 1\n-1 -1\n2 0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<pair<int,int>> kClosest(vector<pair<int,int>>& pts, int k) {
    // Write your code here
    return {};
}

int main() {
    int n, k; cin >> n >> k;
    vector<pair<int,int>> pts(n);
    for (int i = 0; i < n; i++) cin >> pts[i].first >> pts[i].second;
    for (auto &p : kClosest(pts, k)) cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<pair<int,int>> kClosest(vector<pair<int,int>>& pts, int k) {
    auto cmp = [](const pair<int,int>& a, const pair<int,int>& b) {
        long long da = 1LL*a.first*a.first + 1LL*a.second*a.second;
        long long db = 1LL*b.first*b.first + 1LL*b.second*b.second;
        if (da != db) return da < db;
        return a < b;
    };
    priority_queue<pair<int,int>, vector<pair<int,int>>, decltype(cmp)> pq(cmp);
    for (auto &p : pts) {
        pq.push(p);
        if ((int)pq.size() > k) pq.pop();
    }
    vector<pair<int,int>> res;
    while (!pq.empty()) { res.push_back(pq.top()); pq.pop(); }
    reverse(res.begin(), res.end());
    return res;
}

int main() {
    int n, k; cin >> n >> k;
    vector<pair<int,int>> pts(n);
    for (int i = 0; i < n; i++) cin >> pts[i].first >> pts[i].second;
    for (auto &p : kClosest(pts, k)) cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[][] kClosest(int[][] pts, int k) {
        // Write your code here
        return new int[0][0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[][] pts = new int[n][2];
        for (int i = 0; i < n; i++) { pts[i][0] = sc.nextInt(); pts[i][1] = sc.nextInt(); }
        for (int[] p : kClosest(pts, k)) System.out.println(p[0] + " " + p[1]);
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[][] kClosest(int[][] pts, int k) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> {
            long da = (long)a[0]*a[0] + (long)a[1]*a[1];
            long db = (long)b[0]*b[0] + (long)b[1]*b[1];
            if (da != db) return Long.compare(db, da);
            return a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(b[1], a[1]);
        });
        for (int[] p : pts) {
            pq.offer(p);
            if (pq.size() > k) pq.poll();
        }
        int[][] res = new int[k][2];
        for (int i = k - 1; i >= 0; i--) res[i] = pq.poll();
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[][] pts = new int[n][2];
        for (int i = 0; i < n; i++) { pts[i][0] = sc.nextInt(); pts[i][1] = sc.nextInt(); }
        for (int[] p : kClosest(pts, k)) System.out.println(p[0] + " " + p[1]);
    }
}`,
    jsStart: `const fs = require("fs");

function kClosest(pts, k) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], k = t[1], pts = [];
for (let i = 0; i < n; i++) pts.push([t[2 + 2*i], t[3 + 2*i]]);
console.log(kClosest(pts, k).map(p => p.join(" ")).join("\\n"));`,
    jsSol: `const fs = require("fs");

function kClosest(pts, k) {
  pts.sort((a, b) => (a[0]*a[0] + a[1]*a[1]) - (b[0]*b[0] + b[1]*b[1]) || a[0] - b[0] || a[1] - b[1]);
  return pts.slice(0, k);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], k = t[1], pts = [];
for (let i = 0; i < n; i++) pts.push([t[2 + 2*i], t[3 + 2*i]]);
console.log(kClosest(pts, k).map(p => p.join(" ")).join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 64,
    title: "Sort Characters By Frequency",
    difficulty: "medium",
    tags: "Heaps",
    subTags: ["Hash Table", "String"],
    description:
      "Given a string s, sort it in decreasing order based on the frequency of characters. Break ties lexicographically by ASCII character.\n\nInput Format:\nSingle string s.\n\nOutput Format:\nSorted string.",
    constraints: ["1 <= s.length <= 10^5"],
    hints: ["Count character frequencies, then push (freq, char) into a max-heap (or sort unique chars)."],
    editorial: "Count frequencies in an array of 128 ASCII slots, push non-zero pairs into a max-heap ordered by frequency descending (ASCII ascending on tie), and build the result.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "tree", output: "eert", explanation: "'e' appears twice; 'r' and 't' once ('r' < 't')." },
      { input: "cccaaa", output: "aaaccc", explanation: "Both appear 3 times; 'a' < 'c'." },
    ],
    hidden: [
      { input: "Aabb", output: "bbAa" },
      { input: "z", output: "z" },
      { input: "bbaaccc", output: "cccaabb" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

string frequencySort(const string& s) {
    // Write your code here
    return s;
}

int main() {
    string s; cin >> s;
    cout << frequencySort(s) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

string frequencySort(const string& s) {
    int cnt[128] = {0};
    for (unsigned char c : s) cnt[c]++;
    vector<pair<int, char>> v;
    for (int i = 0; i < 128; i++) if (cnt[i] > 0) v.push_back({cnt[i], (char)i});
    sort(v.begin(), v.end(), [](auto &a, auto &b) {
        if (a.first != b.first) return a.first > b.first;
        return a.second < b.second;
    });
    string out;
    for (auto &p : v) out.append(p.first, p.second);
    return out;
}

int main() {
    string s; cin >> s;
    cout << frequencySort(s) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static String frequencySort(String s) {
        // Write your code here
        return s;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(frequencySort(sc.next()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static String frequencySort(String s) {
        int[] cnt = new int[128];
        for (char c : s.toCharArray()) cnt[c]++;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? b[0] - a[0] : a[1] - b[1]);
        for (int i = 0; i < 128; i++) if (cnt[i] > 0) pq.offer(new int[]{cnt[i], i});
        StringBuilder sb = new StringBuilder();
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            for (int i = 0; i < cur[0]; i++) sb.append((char) cur[1]);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(frequencySort(sc.next()));
    }
}`,
    jsStart: `const fs = require("fs");

function frequencySort(s) {
  // Write your code here
  return s;
}

console.log(frequencySort(fs.readFileSync(0, "utf8").trim()));`,
    jsSol: `const fs = require("fs");

function frequencySort(s) {
  const cnt = new Map();
  for (const c of s) cnt.set(c, (cnt.get(c) || 0) + 1);
  return [...cnt.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .map(([c, f]) => c.repeat(f))
    .join("");
}

console.log(frequencySort(fs.readFileSync(0, "utf8").trim()));`,
  }),

  buildProblem({
    problemNumber: 65,
    title: "Merge K Sorted Arrays",
    difficulty: "hard",
    tags: "Heaps",
    subTags: ["Divide and Conquer"],
    description:
      "Given k sorted integer arrays, merge them into a single sorted array.\n\nInput Format:\nFirst line: integer k\nNext k lines: first integer m_i (length of array i) followed by m_i sorted integers\n\nOutput Format:\nAll elements merged in sorted order separated by spaces (or EMPTY if total elements == 0).",
    constraints: ["1 <= k <= 10^3", "Total elements <= 10^5"],
    hints: ["Push (value, arrayIndex, elementIndex) of the first element of each array into a min-heap."],
    editorial: "A min-heap of size k holds the current frontier across all k arrays, yielding O(N log k) total merge time.",
    timeComplexity: "O(N log k)",
    spaceComplexity: "O(k)",
    visible: [
      { input: "3\n3 1 4 5\n3 1 3 4\n2 2 6", output: "1 1 2 3 4 4 5 6", explanation: "All 3 sorted lists merged into one." },
      { input: "2\n2 10 20\n0", output: "10 20", explanation: "Second array is empty." },
    ],
    hidden: [
      { input: "2\n0\n0", output: "EMPTY" },
      { input: "3\n1 -5\n2 -10 0\n1 3", output: "-10 -5 0 3" },
      { input: "1\n4 1 2 3 4", output: "1 2 3 4" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> mergeKSorted(vector<vector<int>>& arrs) {
    // Write your code here
    return {};
}

int main() {
    int k; cin >> k;
    vector<vector<int>> arrs(k);
    for (int i = 0; i < k; i++) {
        int m; cin >> m;
        arrs[i].resize(m);
        for (int j = 0; j < m; j++) cin >> arrs[i][j];
    }
    auto res = mergeKSorted(arrs);
    if (res.empty()) cout << "EMPTY\\n";
    else { for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i + 1 < (int)res.size() ? " " : ""); cout << "\\n"; }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> mergeKSorted(vector<vector<int>>& arrs) {
    using T = tuple<int,int,int>;
    priority_queue<T, vector<T>, greater<T>> pq;
    for (int i = 0; i < (int)arrs.size(); i++) {
        if (!arrs[i].empty()) pq.push(make_tuple(arrs[i][0], i, 0));
    }
    vector<int> res;
    while (!pq.empty()) {
        T top = pq.top(); pq.pop();
        int v = get<0>(top), r = get<1>(top), c = get<2>(top);
        res.push_back(v);
        if (c + 1 < (int)arrs[r].size()) pq.push(make_tuple(arrs[r][c + 1], r, c + 1));
    }
    return res;
}

int main() {
    int k; cin >> k;
    vector<vector<int>> arrs(k);
    for (int i = 0; i < k; i++) {
        int m; cin >> m;
        arrs[i].resize(m);
        for (int j = 0; j < m; j++) cin >> arrs[i][j];
    }
    auto res = mergeKSorted(arrs);
    if (res.empty()) cout << "EMPTY\\n";
    else { for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i + 1 < (int)res.size() ? " " : ""); cout << "\\n"; }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static List<Integer> mergeKSorted(int[][] arrs) {
        // Write your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        int[][] arrs = new int[k][];
        for (int i = 0; i < k; i++) {
            int m = sc.nextInt();
            arrs[i] = new int[m];
            for (int j = 0; j < m; j++) arrs[i][j] = sc.nextInt();
        }
        var res = mergeKSorted(arrs);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) { if (i > 0) sb.append(" "); sb.append(res.get(i)); }
            System.out.println(sb.toString());
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static List<Integer> mergeKSorted(int[][] arrs) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        for (int i = 0; i < arrs.length; i++) {
            if (arrs[i].length > 0) pq.offer(new int[]{arrs[i][0], i, 0});
        }
        List<Integer> res = new ArrayList<>();
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            res.add(cur[0]);
            int r = cur[1], c = cur[2];
            if (c + 1 < arrs[r].length) pq.offer(new int[]{arrs[r][c + 1], r, c + 1});
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        int[][] arrs = new int[k][];
        for (int i = 0; i < k; i++) {
            int m = sc.nextInt();
            arrs[i] = new int[m];
            for (int j = 0; j < m; j++) arrs[i][j] = sc.nextInt();
        }
        var res = mergeKSorted(arrs);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) { if (i > 0) sb.append(" "); sb.append(res.get(i)); }
            System.out.println(sb.toString());
        }
    }
}`,
    jsStart: `const fs = require("fs");

function mergeKSorted(arrs) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
let p = 0, k = t[p++], arrs = [];
for (let i = 0; i < k; i++) {
  const m = t[p++];
  arrs.push(t.slice(p, p + m)); p += m;
}
const res = mergeKSorted(arrs);
console.log(res.length ? res.join(" ") : "EMPTY");`,
    jsSol: `const fs = require("fs");

function mergeKSorted(arrs) {
  const heap = [];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };
  for (let i = 0; i < arrs.length; i++) if (arrs[i].length) push([arrs[i][0], i, 0]);
  const res = [];
  while (heap.length) {
    const [v, r, c] = pop();
    res.push(v);
    if (c + 1 < arrs[r].length) push([arrs[r][c + 1], r, c + 1]);
  }
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
let p = 0, k = t[p++], arrs = [];
for (let i = 0; i < k; i++) {
  const m = t[p++];
  arrs.push(t.slice(p, p + m)); p += m;
}
const res = mergeKSorted(arrs);
console.log(res.length ? res.join(" ") : "EMPTY");`,
  }),

  buildProblem({
    problemNumber: 66,
    title: "Find Median from Data Stream",
    difficulty: "hard",
    tags: "Heaps",
    subTags: ["Design", "Two Heaps"],
    description:
      "Process a stream of q operations: 'add x' inserts integer x, and 'find' prints the current median formatted to 1 decimal place (e.g., 2.0 or 2.5).\n\nInput Format:\nFirst line: integer q\nNext q lines: 'add x' or 'find'\n\nOutput Format:\nMedian with 1 decimal digit for each 'find' query.",
    constraints: ["1 <= q <= 5 * 10^4", "find is only called when at least 1 element has been added."],
    hints: ["Use a max-heap for the smaller half and a min-heap for the larger half.", "Keep sizes balanced so their lengths differ by at most 1."],
    editorial: "Maintain two heaps: lo (max-heap) and hi (min-heap) with lo.size() >= hi.size() and lo.size() - hi.size() <= 1.",
    timeComplexity: "O(log n) add, O(1) find",
    spaceComplexity: "O(n)",
    visible: [
      { input: "5\nadd 1\nadd 2\nfind\nadd 3\nfind", output: "1.5\n2.0", explanation: "Median of [1,2] is 1.5; median of [1,2,3] is 2.0." },
      { input: "3\nadd 5\nfind\nadd 10", output: "5.0", explanation: "Single element 5 has median 5.0." },
    ],
    hidden: [
      { input: "6\nadd -1\nfind\nadd -2\nfind\nadd -3\nfind", output: "-1.0\n-1.5\n-2.0" },
      { input: "4\nadd 10\nadd 20\nadd 30\nfind", output: "20.0" },
      { input: "5\nadd 6\nadd 10\nadd 2\nadd 6\nfind", output: "6.0" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int q; cin >> q;
    // Implement MedianFinder
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int q; cin >> q;
    priority_queue<int> lo;
    priority_queue<int, vector<int>, greater<int>> hi;
    cout << fixed << setprecision(1);
    while (q--) {
        string op; cin >> op;
        if (op == "add") {
            int x; cin >> x;
            lo.push(x);
            hi.push(lo.top()); lo.pop();
            if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }
        } else {
            double med = lo.size() > hi.size() ? lo.top() : (lo.top() + hi.top()) / 2.0;
            cout << med << "\\n";
        }
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        // Implement MedianFinder
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> hi = new PriorityQueue<>();
        StringBuilder sb = new StringBuilder();
        while (q-- > 0) {
            String op = sc.next();
            if (op.equals("add")) {
                lo.offer(sc.nextInt());
                hi.offer(lo.poll());
                if (hi.size() > lo.size()) lo.offer(hi.poll());
            } else {
                double med = lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) / 2.0;
                sb.append(String.format(Locale.US, "%.1f", med)).append("\\n");
            }
        }
        System.out.print(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const q = Number(lines[0]);
// Implement MedianFinder`,
    jsSol: `const fs = require("fs");

class Heap {
  constructor(cmp) { this.a = []; this.cmp = cmp; }
  size() { return this.a.length; }
  peek() { return this.a[0]; }
  push(v) {
    this.a.push(v);
    let i = this.a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(this.a[p], this.a[i]) <= 0) break;
      [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
      i = p;
    }
  }
  pop() {
    const top = this.a[0], last = this.a.pop();
    if (this.a.length) {
      this.a[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < this.a.length && this.cmp(this.a[l], this.a[s]) < 0) s = l;
        if (r < this.a.length && this.cmp(this.a[r], this.a[s]) < 0) s = r;
        if (s === i) break;
        [this.a[i], this.a[s]] = [this.a[s], this.a[i]];
        i = s;
      }
    }
    return top;
  }
}

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const q = Number(lines[0]);
const lo = new Heap((a, b) => b - a), hi = new Heap((a, b) => a - b), out = [];
for (let i = 1; i <= q; i++) {
  const parts = lines[i].trim().split(/\\s+/);
  if (parts[0] === "add") {
    lo.push(Number(parts[1]));
    hi.push(lo.pop());
    if (hi.size() > lo.size()) lo.push(hi.pop());
  } else {
    const med = lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) / 2;
    out.push(med.toFixed(1));
  }
}
console.log(out.join("\\n"));`,
  }),

  // ======================== 12. RECURSION & BACKTRACKING (67-72) ========================
  buildProblem({
    problemNumber: 67,
    title: "Fibonacci Number",
    difficulty: "easy",
    tags: "Recursion & Backtracking",
    subTags: ["Dynamic Programming", "Math"],
    description:
      "Given n, calculate F(n) where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n > 1.\n\nInput Format:\nSingle integer n.\n\nOutput Format:\nSingle integer F(n).",
    constraints: ["0 <= n <= 45"],
    hints: ["Avoid exponential recomputation by memoizing or iterating bottom-up."],
    editorial: "Iterative O(n) / O(1) space recurrence computes F(n) cleanly without stack overflow.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "2", output: "1", explanation: "F(2) = F(1) + F(0) = 1." },
      { input: "4", output: "3", explanation: "F(4) = 3." },
    ],
    hidden: [
      { input: "0", output: "0" },
      { input: "10", output: "55" },
      { input: "30", output: "832040" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long fib(int n) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    cout << fib(n) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long fib(int n) {
    if (n <= 1) return n;
    long long a = 0, b = 1;
    for (int i = 2; i <= n; i++) { long long c = a + b; a = b; b = c; }
    return b;
}

int main() {
    int n; cin >> n;
    cout << fib(n) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long fib(int n) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(fib(sc.nextInt()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long fib(int n) {
        if (n <= 1) return n;
        long a = 0, b = 1;
        for (int i = 2; i <= n; i++) { long c = a + b; a = b; b = c; }
        return b;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(fib(sc.nextInt()));
    }
}`,
    jsStart: `const fs = require("fs");

function fib(n) {
  // Write your code here
  return 0;
}

console.log(fib(Number(fs.readFileSync(0, "utf8").trim())));`,
    jsSol: `const fs = require("fs");

function fib(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

console.log(fib(Number(fs.readFileSync(0, "utf8").trim())));`,
  }),

  buildProblem({
    problemNumber: 68,
    title: "Subsets",
    difficulty: "medium",
    tags: "Recursion & Backtracking",
    subTags: ["Bit Manipulation"],
    description:
      "Given an integer array nums of unique elements sorted ascending, return all possible subsets (the power set) in lexicographical order. Print EMPTY for the empty subset.\n\nInput Format:\nFirst line: integer n\nSecond line: n unique integers\n\nOutput Format:\n2^n lines, one subset per line.",
    constraints: ["1 <= n <= 10"],
    hints: ["At each index, choose either to include nums[i] or skip it."],
    editorial: "Backtrack in DFS order: record current path, then iterate i from start to n-1, push nums[i], recurse, and pop.",
    timeComplexity: "O(n * 2^n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "3\n1 2 3", output: "EMPTY\n1\n1 2\n1 2 3\n1 3\n2\n2 3\n3", explanation: "All 8 subsets in lexicographical order." },
      { input: "1\n0", output: "EMPTY\n0", explanation: "Subsets of [0] are [] and [0]." },
    ],
    hidden: [
      { input: "2\n4 5", output: "EMPTY\n4\n4 5\n5" },
      { input: "1\n9", output: "EMPTY\n9" },
      { input: "2\n1 3", output: "EMPTY\n1\n1 3\n3" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> subsets(vector<int>& nums) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (auto &sub : subsets(a)) {
        if (sub.empty()) cout << "EMPTY\\n";
        else { for (int i = 0; i < (int)sub.size(); i++) cout << sub[i] << (i + 1 < (int)sub.size() ? " " : ""); cout << "\\n"; }
    }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> subsets(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    vector<int> cur;
    function<void(int)> dfs = [&](int idx) {
        res.push_back(cur);
        for (int i = idx; i < (int)nums.size(); i++) {
            cur.push_back(nums[i]);
            dfs(i + 1);
            cur.pop_back();
        }
    };
    dfs(0);
    return res;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (auto &sub : subsets(a)) {
        if (sub.empty()) cout << "EMPTY\\n";
        else { for (int i = 0; i < (int)sub.size(); i++) cout << sub[i] << (i + 1 < (int)sub.size() ? " " : ""); cout << "\\n"; }
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static List<List<Integer>> subsets(int[] nums) {
        // Write your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        for (var sub : subsets(a)) {
            if (sub.isEmpty()) System.out.println("EMPTY");
            else {
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < sub.size(); i++) { if (i > 0) sb.append(" "); sb.append(sub.get(i)); }
                System.out.println(sb.toString());
            }
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static void dfs(int[] nums, int idx, List<Integer> cur, List<List<Integer>> res) {
        res.add(new ArrayList<>(cur));
        for (int i = idx; i < nums.length; i++) {
            cur.add(nums[i]);
            dfs(nums, i + 1, cur, res);
            cur.remove(cur.size() - 1);
        }
    }
    public static List<List<Integer>> subsets(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        dfs(nums, 0, new ArrayList<>(), res);
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        for (var sub : subsets(a)) {
            if (sub.isEmpty()) System.out.println("EMPTY");
            else {
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < sub.size(); i++) { if (i > 0) sb.append(" "); sb.append(sub.get(i)); }
                System.out.println(sb.toString());
            }
        }
    }
}`,
    jsStart: `const fs = require("fs");

function subsets(nums) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(subsets(t.slice(1, 1 + t[0])).map(s => s.length ? s.join(" ") : "EMPTY").join("\\n"));`,
    jsSol: `const fs = require("fs");

function subsets(nums) {
  nums.sort((a, b) => a - b);
  const res = [], cur = [];
  const dfs = (idx) => {
    res.push([...cur]);
    for (let i = idx; i < nums.length; i++) {
      cur.push(nums[i]);
      dfs(i + 1);
      cur.pop();
    }
  };
  dfs(0);
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(subsets(t.slice(1, 1 + t[0])).map(s => s.length ? s.join(" ") : "EMPTY").join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 69,
    title: "Permutations",
    difficulty: "medium",
    tags: "Recursion & Backtracking",
    subTags: ["Array"],
    description:
      "Given an array nums of n distinct integers, return all possible permutations in lexicographical order.\n\nInput Format:\nFirst line: integer n\nSecond line: n distinct integers\n\nOutput Format:\nn! lines, one permutation per line.",
    constraints: ["1 <= n <= 6"],
    hints: ["Sort nums ascending first, then backtrack with a used[] boolean array."],
    editorial: "Sorting first and picking unused elements in ascending order naturally generates all n! permutations in lexicographical order.",
    timeComplexity: "O(n * n!)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "3\n1 2 3", output: "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1", explanation: "All 6 permutations in lexicographical order." },
      { input: "2\n0 1", output: "0 1\n1 0", explanation: "Two permutations." },
    ],
    hidden: [
      { input: "1\n1", output: "1" },
      { input: "2\n5 2", output: "2 5\n5 2" },
      { input: "3\n3 1 2", output: "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> permute(vector<int>& nums) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (auto &p : permute(a)) {
        for (int i = 0; i < n; i++) cout << p[i] << (i + 1 < n ? " " : "");
        cout << "\\n";
    }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> permute(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    vector<int> cur;
    vector<bool> used(nums.size(), false);
    function<void()> dfs = [&]() {
        if (cur.size() == nums.size()) { res.push_back(cur); return; }
        for (int i = 0; i < (int)nums.size(); i++) {
            if (used[i]) continue;
            used[i] = true; cur.push_back(nums[i]);
            dfs();
            cur.pop_back(); used[i] = false;
        }
    };
    dfs();
    return res;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (auto &p : permute(a)) {
        for (int i = 0; i < n; i++) cout << p[i] << (i + 1 < n ? " " : "");
        cout << "\\n";
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static List<List<Integer>> permute(int[] nums) {
        // Write your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        for (var p : permute(a)) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(p.get(i)); }
            System.out.println(sb.toString());
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static void dfs(int[] nums, boolean[] used, List<Integer> cur, List<List<Integer>> res) {
        if (cur.size() == nums.length) { res.add(new ArrayList<>(cur)); return; }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true; cur.add(nums[i]);
            dfs(nums, used, cur, res);
            cur.remove(cur.size() - 1); used[i] = false;
        }
    }
    public static List<List<Integer>> permute(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        dfs(nums, new boolean[nums.length], new ArrayList<>(), res);
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        for (var p : permute(a)) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(p.get(i)); }
            System.out.println(sb.toString());
        }
    }
}`,
    jsStart: `const fs = require("fs");

function permute(nums) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(permute(t.slice(1, 1 + t[0])).map(p => p.join(" ")).join("\\n"));`,
    jsSol: `const fs = require("fs");

function permute(nums) {
  nums.sort((a, b) => a - b);
  const res = [], cur = [], used = new Array(nums.length).fill(false);
  const dfs = () => {
    if (cur.length === nums.length) { res.push([...cur]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true; cur.push(nums[i]);
      dfs();
      cur.pop(); used[i] = false;
    }
  };
  dfs();
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(permute(t.slice(1, 1 + t[0])).map(p => p.join(" ")).join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 70,
    title: "Combination Sum",
    difficulty: "medium",
    tags: "Recursion & Backtracking",
    subTags: ["Array"],
    description:
      "Given an array of distinct positive integers candidates and a target integer, return all unique combinations where the chosen numbers sum to target (same number may be chosen unlimited times). Output combinations sorted ascending and lexicographically (or NONE if none exist).\n\nInput Format:\nFirst line: integers n and target\nSecond line: n distinct positive integers\n\nOutput Format:\nOne combination per line, or NONE.",
    constraints: ["1 <= n <= 30", "2 <= candidates[i] <= 40", "1 <= target <= 40"],
    hints: ["Sort candidates first so you can prune when candidates[i] > remaining.", "Recurse with the same index i (not i+1) to allow reuse."],
    editorial: "Sort candidates and backtrack with index i to avoid duplicate combinations across different orderings.",
    timeComplexity: "O(N^(T/M))",
    spaceComplexity: "O(T/M)",
    visible: [
      { input: "4 7\n2 3 6 7", output: "2 2 3\n7", explanation: "2+2+3=7 and 7=7." },
      { input: "3 8\n2 3 5", output: "2 2 2 2\n2 3 3\n3 5", explanation: "Three combinations sum to 8." },
    ],
    hidden: [
      { input: "1 1\n2", output: "NONE" },
      { input: "2 6\n2 4", output: "2 2 2\n2 4" },
      { input: "1 6\n3", output: "3 3" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> combinationSum(vector<int>& cand, int target) {
    // Write your code here
    return {};
}

int main() {
    int n, target; cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = combinationSum(a, target);
    if (res.empty()) cout << "NONE\\n";
    else for (auto &c : res) { for (int i = 0; i < (int)c.size(); i++) cout << c[i] << (i + 1 < (int)c.size() ? " " : ""); cout << "\\n"; }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> combinationSum(vector<int>& cand, int target) {
    sort(cand.begin(), cand.end());
    vector<vector<int>> res;
    vector<int> cur;
    function<void(int,int)> dfs = [&](int idx, int rem) {
        if (rem == 0) { res.push_back(cur); return; }
        for (int i = idx; i < (int)cand.size() && cand[i] <= rem; i++) {
            cur.push_back(cand[i]);
            dfs(i, rem - cand[i]);
            cur.pop_back();
        }
    };
    dfs(0, target);
    return res;
}

int main() {
    int n, target; cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    auto res = combinationSum(a, target);
    if (res.empty()) cout << "NONE\\n";
    else for (auto &c : res) { for (int i = 0; i < (int)c.size(); i++) cout << c[i] << (i + 1 < (int)c.size() ? " " : ""); cout << "\\n"; }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static List<List<Integer>> combinationSum(int[] cand, int target) {
        // Write your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), target = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        var res = combinationSum(a, target);
        if (res.isEmpty()) System.out.println("NONE");
        else for (var c : res) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < c.size(); i++) { if (i > 0) sb.append(" "); sb.append(c.get(i)); }
            System.out.println(sb.toString());
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static void dfs(int[] cand, int idx, int rem, List<Integer> cur, List<List<Integer>> res) {
        if (rem == 0) { res.add(new ArrayList<>(cur)); return; }
        for (int i = idx; i < cand.length && cand[i] <= rem; i++) {
            cur.add(cand[i]);
            dfs(cand, i, rem - cand[i], cur, res);
            cur.remove(cur.size() - 1);
        }
    }
    public static List<List<Integer>> combinationSum(int[] cand, int target) {
        Arrays.sort(cand);
        List<List<Integer>> res = new ArrayList<>();
        dfs(cand, 0, target, new ArrayList<>(), res);
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), target = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        var res = combinationSum(a, target);
        if (res.isEmpty()) System.out.println("NONE");
        else for (var c : res) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < c.size(); i++) { if (i > 0) sb.append(" "); sb.append(c.get(i)); }
            System.out.println(sb.toString());
        }
    }
}`,
    jsStart: `const fs = require("fs");

function combinationSum(cand, target) {
  // Write your code here
  return [];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const res = combinationSum(t.slice(2, 2 + t[0]), t[1]);
console.log(res.length ? res.map(c => c.join(" ")).join("\\n") : "NONE");`,
    jsSol: `const fs = require("fs");

function combinationSum(cand, target) {
  cand.sort((a, b) => a - b);
  const res = [], cur = [];
  const dfs = (idx, rem) => {
    if (rem === 0) { res.push([...cur]); return; }
    for (let i = idx; i < cand.length && cand[i] <= rem; i++) {
      cur.push(cand[i]);
      dfs(i, rem - cand[i]);
      cur.pop();
    }
  };
  dfs(0, target);
  return res;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const res = combinationSum(t.slice(2, 2 + t[0]), t[1]);
console.log(res.length ? res.map(c => c.join(" ")).join("\\n") : "NONE");`,
  }),

  buildProblem({
    problemNumber: 71,
    title: "Generate Parentheses",
    difficulty: "medium",
    tags: "Recursion & Backtracking",
    subTags: ["String"],
    description:
      "Given n pairs of parentheses, generate all combinations of well-formed parentheses in lexicographical order (try '(' before ')').\n\nInput Format:\nSingle integer n.\n\nOutput Format:\nOne valid parenthesis string per line.",
    constraints: ["1 <= n <= 8"],
    hints: ["Track open and close counts.", "Add '(' if open < n; add ')' if close < open."],
    editorial: "Backtracking with open and close counts explores '(' before ')' to yield valid balanced strings in sorted order.",
    timeComplexity: "O(Catalan(n))",
    spaceComplexity: "O(n)",
    visible: [
      { input: "3", output: "((()))\n(()())\n(())()\n()(())\n()()()", explanation: "5 valid combinations for n=3." },
      { input: "1", output: "()", explanation: "Only one combination for n=1." },
    ],
    hidden: [
      { input: "2", output: "(())\n()()" },
      { input: "4", output: "(((())))\n((()()))\n((())())\n((()))()\n(()(()))\n(()()())\n(()())()\n(())(())\n(())()()\n()((()))\n()(()())\n()(())()\n()()(())\n()()()()" },
      { input: "1", output: "()" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<string> generateParenthesis(int n) {
    // Write your code here
    return {};
}

int main() {
    int n; cin >> n;
    for (auto &s : generateParenthesis(n)) cout << s << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<string> generateParenthesis(int n) {
    vector<string> res;
    string cur;
    function<void(int,int)> dfs = [&](int open, int close) {
        if ((int)cur.size() == 2 * n) { res.push_back(cur); return; }
        if (open < n) { cur.push_back('('); dfs(open + 1, close); cur.pop_back(); }
        if (close < open) { cur.push_back(')'); dfs(open, close + 1); cur.pop_back(); }
    };
    dfs(0, 0);
    return res;
}

int main() {
    int n; cin >> n;
    for (auto &s : generateParenthesis(n)) cout << s << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static List<String> generateParenthesis(int n) {
        // Write your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        for (String s : generateParenthesis(sc.nextInt())) System.out.println(s);
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static void dfs(int n, int open, int close, StringBuilder sb, List<String> res) {
        if (sb.length() == 2 * n) { res.add(sb.toString()); return; }
        if (open < n) { sb.append('('); dfs(n, open + 1, close, sb, res); sb.deleteCharAt(sb.length() - 1); }
        if (close < open) { sb.append(')'); dfs(n, open, close + 1, sb, res); sb.deleteCharAt(sb.length() - 1); }
    }
    public static List<String> generateParenthesis(int n) {
        List<String> res = new ArrayList<>();
        dfs(n, 0, 0, new StringBuilder(), res);
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        for (String s : generateParenthesis(sc.nextInt())) System.out.println(s);
    }
}`,
    jsStart: `const fs = require("fs");

function generateParenthesis(n) {
  // Write your code here
  return [];
}

console.log(generateParenthesis(Number(fs.readFileSync(0, "utf8").trim())).join("\\n"));`,
    jsSol: `const fs = require("fs");

function generateParenthesis(n) {
  const res = [];
  const dfs = (open, close, cur) => {
    if (cur.length === 2 * n) { res.push(cur); return; }
    if (open < n) dfs(open + 1, close, cur + "(");
    if (close < open) dfs(open, close + 1, cur + ")");
  };
  dfs(0, 0, "");
  return res;
}

console.log(generateParenthesis(Number(fs.readFileSync(0, "utf8").trim())).join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 72,
    title: "N-Queens II (Count Solutions)",
    difficulty: "hard",
    tags: "Recursion & Backtracking",
    subTags: ["Bitmask"],
    description:
      "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given integer n, return the number of distinct solutions.\n\nInput Format:\nSingle integer n.\n\nOutput Format:\nSingle integer count of valid placements.",
    constraints: ["1 <= n <= 12"],
    hints: ["Place one queen per row.", "Track occupied columns, main diagonals (r - c), and anti-diagonals (r + c)."],
    editorial: "Row-by-row backtracking using boolean arrays (or bitmasks) for columns and both diagonals finds all valid boards cleanly.",
    timeComplexity: "O(n!)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "4", output: "2", explanation: "There are 2 distinct solutions for 4-Queens." },
      { input: "1", output: "1", explanation: "1-Queen has 1 solution." },
    ],
    hidden: [
      { input: "2", output: "0" },
      { input: "3", output: "0" },
      { input: "8", output: "92" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int totalNQueens(int n) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    cout << totalNQueens(n) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int totalNQueens(int n) {
    vector<bool> col(n, false), d1(2 * n, false), d2(2 * n, false);
    int ans = 0;
    function<void(int)> dfs = [&](int r) {
        if (r == n) { ans++; return; }
        for (int c = 0; c < n; c++) {
            if (col[c] || d1[r - c + n] || d2[r + c]) continue;
            col[c] = d1[r - c + n] = d2[r + c] = true;
            dfs(r + 1);
            col[c] = d1[r - c + n] = d2[r + c] = false;
        }
    };
    dfs(0);
    return ans;
}

int main() {
    int n; cin >> n;
    cout << totalNQueens(n) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int totalNQueens(int n) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(totalNQueens(sc.nextInt()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    static int ans = 0;
    static void dfs(int r, int n, boolean[] col, boolean[] d1, boolean[] d2) {
        if (r == n) { ans++; return; }
        for (int c = 0; c < n; c++) {
            if (col[c] || d1[r - c + n] || d2[r + c]) continue;
            col[c] = d1[r - c + n] = d2[r + c] = true;
            dfs(r + 1, n, col, d1, d2);
            col[c] = d1[r - c + n] = d2[r + c] = false;
        }
    }
    public static int totalNQueens(int n) {
        ans = 0;
        dfs(0, n, new boolean[n], new boolean[2 * n], new boolean[2 * n]);
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(totalNQueens(sc.nextInt()));
    }
}`,
    jsStart: `const fs = require("fs");

function totalNQueens(n) {
  // Write your code here
  return 0;
}

console.log(totalNQueens(Number(fs.readFileSync(0, "utf8").trim())));`,
    jsSol: `const fs = require("fs");

function totalNQueens(n) {
  const col = new Array(n).fill(false), d1 = new Array(2 * n).fill(false), d2 = new Array(2 * n).fill(false);
  let ans = 0;
  const dfs = (r) => {
    if (r === n) { ans++; return; }
    for (let c = 0; c < n; c++) {
      if (col[c] || d1[r - c + n] || d2[r + c]) continue;
      col[c] = d1[r - c + n] = d2[r + c] = true;
      dfs(r + 1);
      col[c] = d1[r - c + n] = d2[r + c] = false;
    }
  };
  dfs(0);
  return ans;
}

console.log(totalNQueens(Number(fs.readFileSync(0, "utf8").trim())));`,
  }),
];

module.exports = batch4;
