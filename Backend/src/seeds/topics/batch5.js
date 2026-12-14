const { buildProblem } = require("../problemBuilder");

const batch5 = [
  // ======================== 13. GRAPH (73-78) ========================
  buildProblem({
    problemNumber: 73,
    title: "Number of Islands",
    difficulty: "medium",
    tags: "Graph",
    subTags: ["DFS", "BFS", "Matrix"],
    description:
      "Given an m x n 2D binary grid where '1' represents land and '0' represents water, count the number of islands (connected horizontally/vertically).\n\nInput Format:\nFirst line: integers m and n\nNext m lines: string of length n ('0' and '1')\n\nOutput Format:\nSingle integer number of islands.",
    constraints: ["1 <= m, n <= 300"],
    hints: ["Scan every cell; whenever you see '1', increment count and flood-fill the entire island to '0' using BFS/DFS."],
    editorial: "Each unvisited land cell triggers a DFS/BFS marking all connected land cells visited, ensuring each cell is processed O(1) times.",
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n)",
    visible: [
      { input: "4 5\n11110\n11010\n11000\n00000", output: "1", explanation: "All 1s are connected as 1 island." },
      { input: "4 5\n11000\n11000\n00100\n00011", output: "3", explanation: "Three separate islands." },
    ],
    hidden: [
      { input: "1 1\n0", output: "0" },
      { input: "1 1\n1", output: "1" },
      { input: "3 3\n101\n010\n101", output: "5" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int numIslands(vector<string>& grid) {
    // Write your code here
    return 0;
}

int main() {
    int m, n; cin >> m >> n;
    vector<string> g(m);
    for (int i = 0; i < m; i++) cin >> g[i];
    cout << numIslands(g) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int numIslands(vector<string>& g) {
    int m = g.size(), n = g[0].size(), cnt = 0;
    int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
    for (int r = 0; r < m; r++) {
        for (int c = 0; c < n; c++) {
            if (g[r][c] == '1') {
                cnt++;
                queue<pair<int,int>> q; q.push({r, c}); g[r][c] = '0';
                while (!q.empty()) {
                    pair<int,int> cur = q.front(); q.pop();
                    int cr = cur.first, cc = cur.second;
                    for (int k = 0; k < 4; k++) {
                        int nr = cr + dr[k], nc = cc + dc[k];
                        if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] == '1') {
                            g[nr][nc] = '0'; q.push({nr, nc});
                        }
                    }
                }
            }
        }
    }
    return cnt;
}

int main() {
    int m, n; cin >> m >> n;
    vector<string> g(m);
    for (int i = 0; i < m; i++) cin >> g[i];
    cout << numIslands(g) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int numIslands(char[][] g) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt();
        char[][] g = new char[m][];
        for (int i = 0; i < m; i++) g[i] = sc.next().toCharArray();
        System.out.println(numIslands(g));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int numIslands(char[][] g) {
        int m = g.length, n = g[0].length, cnt = 0;
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (g[r][c] == '1') {
                    cnt++;
                    Queue<int[]> q = new ArrayDeque<>(); q.offer(new int[]{r, c}); g[r][c] = '0';
                    while (!q.isEmpty()) {
                        int[] cur = q.poll();
                        for (int[] d : dirs) {
                            int nr = cur[0] + d[0], nc = cur[1] + d[1];
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] == '1') {
                                g[nr][nc] = '0'; q.offer(new int[]{nr, nc});
                            }
                        }
                    }
                }
            }
        }
        return cnt;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt();
        char[][] g = new char[m][];
        for (int i = 0; i < m; i++) g[i] = sc.next().toCharArray();
        System.out.println(numIslands(g));
    }
}`,
    jsStart: `const fs = require("fs");

function numIslands(grid) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const m = Number(t[0]), n = Number(t[1]);
const grid = t.slice(2, 2 + m).map(r => r.split(""));
console.log(numIslands(grid));`,
    jsSol: `const fs = require("fs");

function numIslands(g) {
  const m = g.length, n = g[0].length, dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  let cnt = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (g[r][c] === "1") {
        cnt++;
        const q = [[r, c]]; g[r][c] = "0"; let h = 0;
        while (h < q.length) {
          const [cr, cc] = q[h++];
          for (const [dr, dc] of dirs) {
            const nr = cr + dr, nc = cc + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] === "1") {
              g[nr][nc] = "0"; q.push([nr, nc]);
            }
          }
        }
      }
    }
  }
  return cnt;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
const m = Number(t[0]), n = Number(t[1]);
const grid = t.slice(2, 2 + m).map(r => r.split(""));
console.log(numIslands(grid));`,
  }),

  buildProblem({
    problemNumber: 74,
    title: "Flood Fill",
    difficulty: "easy",
    tags: "Graph",
    subTags: ["DFS", "BFS", "Matrix"],
    description:
      "Given an m x n integer image, starting pixel (sr, sc), and new color, perform a flood fill starting from (sr, sc) replacing all 4-directionally connected pixels of the original color with newColor.\n\nInput Format:\nFirst line: integers m, n, sr, sc, color\nNext m lines: n space-separated integers\n\nOutput Format:\nm lines of n space-separated integers.",
    constraints: ["1 <= m, n <= 50"],
    hints: ["If image[sr][sc] == newColor, return immediately to avoid infinite loops."],
    editorial: "Store orig = image[sr][sc]; if orig != color, run BFS/DFS over 4-neighbors matching orig.",
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n)",
    visible: [
      { input: "3 3 1 1 2\n1 1 1\n1 1 0\n1 0 1", output: "2 2 2\n2 2 0\n2 0 1", explanation: "All 1s connected to (1,1) become 2." },
      { input: "2 3 0 0 0\n0 0 0\n0 0 0", output: "0 0 0\n0 0 0", explanation: "Original color already equals new color." },
    ],
    hidden: [
      { input: "1 1 0 0 9\n3", output: "9" },
      { input: "2 2 0 1 5\n1 2\n2 2", output: "1 5\n5 5" },
      { input: "3 3 0 0 7\n1 0 1\n0 1 0\n1 0 1", output: "7 0 1\n0 1 0\n1 0 1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> floodFill(vector<vector<int>>& img, int sr, int sc, int color) {
    // Write your code here
    return img;
}

int main() {
    int m, n, sr, sc, col; cin >> m >> n >> sr >> sc >> col;
    vector<vector<int>> img(m, vector<int>(n));
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) cin >> img[i][j];
    auto res = floodFill(img, sr, sc, col);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) cout << res[i][j] << (j + 1 < n ? " " : "");
        cout << "\\n";
    }
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> floodFill(vector<vector<int>>& img, int sr, int sc, int color) {
    int orig = img[sr][sc];
    if (orig == color) return img;
    int m = img.size(), n = img[0].size();
    queue<pair<int,int>> q; q.push({sr, sc}); img[sr][sc] = color;
    int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
    while (!q.empty()) {
        pair<int,int> cur = q.front(); q.pop();
        int r = cur.first, c = cur.second;
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && img[nr][nc] == orig) {
                img[nr][nc] = color; q.push({nr, nc});
            }
        }
    }
    return img;
}

int main() {
    int m, n, sr, sc, col; cin >> m >> n >> sr >> sc >> col;
    vector<vector<int>> img(m, vector<int>(n));
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) cin >> img[i][j];
    auto res = floodFill(img, sr, sc, col);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) cout << res[i][j] << (j + 1 < n ? " " : "");
        cout << "\\n";
    }
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[][] floodFill(int[][] img, int sr, int sc, int color) {
        // Write your code here
        return img;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt(), sr = sc.nextInt(), c = sc.nextInt(), col = sc.nextInt();
        int[][] img = new int[m][n];
        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) img[i][j] = sc.nextInt();
        int[][] res = floodFill(img, sr, c, col);
        for (int i = 0; i < m; i++) {
            StringBuilder sb = new StringBuilder();
            for (int j = 0; j < n; j++) { if (j > 0) sb.append(" "); sb.append(res[i][j]); }
            System.out.println(sb.toString());
        }
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[][] floodFill(int[][] img, int sr, int sc, int color) {
        int orig = img[sr][sc];
        if (orig == color) return img;
        int m = img.length, n = img[0].length;
        Queue<int[]> q = new ArrayDeque<>(); q.offer(new int[]{sr, sc}); img[sr][sc] = color;
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && img[nr][nc] == orig) {
                    img[nr][nc] = color; q.offer(new int[]{nr, nc});
                }
            }
        }
        return img;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt(), sr = sc.nextInt(), c = sc.nextInt(), col = sc.nextInt();
        int[][] img = new int[m][n];
        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) img[i][j] = sc.nextInt();
        int[][] res = floodFill(img, sr, c, col);
        for (int i = 0; i < m; i++) {
            StringBuilder sb = new StringBuilder();
            for (int j = 0; j < n; j++) { if (j > 0) sb.append(" "); sb.append(res[i][j]); }
            System.out.println(sb.toString());
        }
    }
}`,
    jsStart: `const fs = require("fs");

function floodFill(img, sr, sc, color) {
  // Write your code here
  return img;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const [m, n, sr, sc, col] = t;
const img = [];
for (let i = 0; i < m; i++) img.push(t.slice(5 + i * n, 5 + (i + 1) * n));
console.log(floodFill(img, sr, sc, col).map(r => r.join(" ")).join("\\n"));`,
    jsSol: `const fs = require("fs");

function floodFill(img, sr, sc, color) {
  const orig = img[sr][sc];
  if (orig === color) return img;
  const m = img.length, n = img[0].length, q = [[sr, sc]], dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  img[sr][sc] = color; let h = 0;
  while (h < q.length) {
    const [r, c] = q[h++];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && img[nr][nc] === orig) {
        img[nr][nc] = color; q.push([nr, nc]);
      }
    }
  }
  return img;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const [m, n, sr, sc, col] = t;
const img = [];
for (let i = 0; i < m; i++) img.push(t.slice(5 + i * n, 5 + (i + 1) * n));
console.log(floodFill(img, sr, sc, col).map(r => r.join(" ")).join("\\n"));`,
  }),

  buildProblem({
    problemNumber: 75,
    title: "Course Schedule (Cycle Detection)",
    difficulty: "medium",
    tags: "Graph",
    subTags: ["Topological Sort", "BFS"],
    description:
      "There are n courses labeled 0..n-1 and m prerequisite pairs [a, b] meaning you must take b before a. Return true if you can finish all courses, false if there is a dependency cycle.\n\nInput Format:\nFirst line: integers n and m\nNext m lines: two integers a b\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= n <= 2000", "0 <= m <= 5000"],
    hints: ["Compute indegrees for all courses and run Kahn's BFS topological sort."],
    editorial: "Build directed graph b -> a with indegree[a]++. Push 0-indegree nodes into a queue and count how many nodes get processed. If processed == n, no cycle exists.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V + E)",
    visible: [
      { input: "2 1\n1 0", output: "true", explanation: "Take course 0 then course 1." },
      { input: "2 2\n1 0\n0 1", output: "false", explanation: "Cycle 0 <-> 1 prevents completion." },
    ],
    hidden: [
      { input: "4 3\n1 0\n2 1\n3 2", output: "true" },
      { input: "3 3\n0 1\n1 2\n2 0", output: "false" },
      { input: "5 0", output: "true" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool canFinish(int n, vector<pair<int,int>>& pre) {
    // Write your code here
    return false;
}

int main() {
    int n, m; cin >> n >> m;
    vector<pair<int,int>> pre(m);
    for (int i = 0; i < m; i++) cin >> pre[i].first >> pre[i].second;
    cout << (canFinish(n, pre) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool canFinish(int n, vector<pair<int,int>>& pre) {
    vector<vector<int>> adj(n);
    vector<int> indeg(n, 0);
    for (auto &e : pre) { adj[e.second].push_back(e.first); indeg[e.first]++; }
    queue<int> q;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
    int done = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop(); done++;
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return done == n;
}

int main() {
    int n, m; cin >> n >> m;
    vector<pair<int,int>> pre(m);
    for (int i = 0; i < m; i++) cin >> pre[i].first >> pre[i].second;
    cout << (canFinish(n, pre) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean canFinish(int n, int[][] pre) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        int[][] pre = new int[m][2];
        for (int i = 0; i < m; i++) { pre[i][0] = sc.nextInt(); pre[i][1] = sc.nextInt(); }
        System.out.println(canFinish(n, pre) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean canFinish(int n, int[][] pre) {
        List<Integer>[] adj = new List[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        int[] indeg = new int[n];
        for (int[] e : pre) { adj[e[1]].add(e[0]); indeg[e[0]]++; }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
        int done = 0;
        while (!q.isEmpty()) {
            int u = q.poll(); done++;
            for (int v : adj[u]) if (--indeg[v] == 0) q.offer(v);
        }
        return done == n;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        int[][] pre = new int[m][2];
        for (int i = 0; i < m; i++) { pre[i][0] = sc.nextInt(); pre[i][1] = sc.nextInt(); }
        System.out.println(canFinish(n, pre) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function canFinish(n, pre) {
  // Write your code here
  return false;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], m = t[1], pre = [];
for (let i = 0; i < m; i++) pre.push([t[2 + 2*i], t[3 + 2*i]]);
console.log(canFinish(n, pre) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function canFinish(n, pre) {
  const adj = Array.from({ length: n }, () => []), indeg = new Array(n).fill(0);
  for (const [a, b] of pre) { adj[b].push(a); indeg[a]++; }
  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  let h = 0, done = 0;
  while (h < q.length) {
    const u = q[h++]; done++;
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return done === n;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], m = t[1], pre = [];
for (let i = 0; i < m; i++) pre.push([t[2 + 2*i], t[3 + 2*i]]);
console.log(canFinish(n, pre) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 76,
    title: "Shortest Path in Unweighted Graph",
    difficulty: "medium",
    tags: "Graph",
    subTags: ["BFS"],
    description:
      "Given an undirected unweighted graph with n vertices (0..n-1) and m edges, find the shortest path distance from source src to every vertex (-1 if unreachable).\n\nInput Format:\nFirst line: integers n, m, src\nNext m lines: integers u v\n\nOutput Format:\nn space-separated distances from src.",
    constraints: ["1 <= n <= 10^4", "0 <= m <= 5 * 10^4"],
    hints: ["BFS from src guarantees the first visit to each node is via a shortest path."],
    editorial: "Run BFS initializing dist[src] = 0 and others -1, updating dist[v] = dist[u] + 1 for unvisited neighbors.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V + E)",
    visible: [
      { input: "5 4 0\n0 1\n0 2\n1 3\n3 4", output: "0 1 1 2 3", explanation: "Shortest distances from vertex 0." },
      { input: "4 2 0\n0 1\n2 3", output: "0 1 -1 -1", explanation: "Vertices 2 and 3 are disconnected from 0." },
    ],
    hidden: [
      { input: "1 0 0", output: "0" },
      { input: "4 4 2\n0 1\n1 2\n2 3\n3 0", output: "2 1 0 1" },
      { input: "3 0 1", output: "-1 0 -1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<int> shortestDistances(int n, vector<pair<int,int>>& edges, int src) {
    // Write your code here
    return vector<int>(n, -1);
}

int main() {
    int n, m, src; cin >> n >> m >> src;
    vector<pair<int,int>> e(m);
    for (int i = 0; i < m; i++) cin >> e[i].first >> e[i].second;
    auto d = shortestDistances(n, e, src);
    for (int i = 0; i < n; i++) cout << d[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<int> shortestDistances(int n, vector<pair<int,int>>& edges, int src) {
    vector<vector<int>> adj(n);
    for (auto &e : edges) { adj[e.first].push_back(e.second); adj[e.second].push_back(e.first); }
    vector<int> dist(n, -1);
    queue<int> q; dist[src] = 0; q.push(src);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
    return dist;
}

int main() {
    int n, m, src; cin >> n >> m >> src;
    vector<pair<int,int>> e(m);
    for (int i = 0; i < m; i++) cin >> e[i].first >> e[i].second;
    auto d = shortestDistances(n, e, src);
    for (int i = 0; i < n; i++) cout << d[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int[] shortestDistances(int n, int[][] edges, int src) {
        // Write your code here
        return new int[n];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), src = sc.nextInt();
        int[][] e = new int[m][2];
        for (int i = 0; i < m; i++) { e[i][0] = sc.nextInt(); e[i][1] = sc.nextInt(); }
        int[] d = shortestDistances(n, e, src);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(d[i]); }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int[] shortestDistances(int n, int[][] edges, int src) {
        List<Integer>[] adj = new List[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int[] e : edges) { adj[e[0]].add(e[1]); adj[e[1]].add(e[0]); }
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new ArrayDeque<>();
        dist[src] = 0; q.offer(src);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj[u]) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.offer(v); }
        }
        return dist;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), src = sc.nextInt();
        int[][] e = new int[m][2];
        for (int i = 0; i < m; i++) { e[i][0] = sc.nextInt(); e[i][1] = sc.nextInt(); }
        int[] d = shortestDistances(n, e, src);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(d[i]); }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function shortestDistances(n, edges, src) {
  // Write your code here
  return new Array(n).fill(-1);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const [n, m, src] = t, edges = [];
for (let i = 0; i < m; i++) edges.push([t[3 + 2*i], t[4 + 2*i]]);
console.log(shortestDistances(n, edges, src).join(" "));`,
    jsSol: `const fs = require("fs");

function shortestDistances(n, edges, src) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const dist = new Array(n).fill(-1), q = [src];
  dist[src] = 0; let h = 0;
  while (h < q.length) {
    const u = q[h++];
    for (const v of adj[u]) if (dist[v] === -1) { dist[v] = dist[u] + 1; q.push(v); }
  }
  return dist;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const [n, m, src] = t, edges = [];
for (let i = 0; i < m; i++) edges.push([t[3 + 2*i], t[4 + 2*i]]);
console.log(shortestDistances(n, edges, src).join(" "));`,
  }),

  buildProblem({
    problemNumber: 77,
    title: "Rotting Oranges",
    difficulty: "medium",
    tags: "Graph",
    subTags: ["BFS", "Matrix"],
    description:
      "In an m x n grid: 0 is empty, 1 is fresh orange, 2 is rotten orange. Every minute, any fresh orange 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum minutes until no fresh orange remains, or -1 if impossible.\n\nInput Format:\nFirst line: integers m and n\nNext m lines: n integers (0, 1, or 2)\n\nOutput Format:\nMinimum minutes or -1.",
    constraints: ["1 <= m, n <= 100"],
    hints: ["Push ALL initial rotten oranges into a BFS queue simultaneously (multi-source BFS)."],
    editorial: "Multi-source BFS tracks remaining fresh count and spreads rot minute-by-minute layer by layer.",
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n)",
    visible: [
      { input: "3 3\n2 1 1\n1 1 0\n0 1 1", output: "4", explanation: "All fresh oranges rot in 4 minutes." },
      { input: "3 3\n2 1 1\n0 1 1\n1 0 1", output: "-1", explanation: "Bottom-left orange (2,0) is isolated." },
    ],
    hidden: [
      { input: "1 2\n0 2", output: "0" },
      { input: "1 2\n0 1", output: "-1" },
      { input: "2 2\n2 1\n1 2", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int orangesRotting(vector<vector<int>>& grid) {
    // Write your code here
    return -1;
}

int main() {
    int m, n; cin >> m >> n;
    vector<vector<int>> g(m, vector<int>(n));
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) cin >> g[i][j];
    cout << orangesRotting(g) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int orangesRotting(vector<vector<int>>& g) {
    int m = g.size(), n = g[0].size(), fresh = 0, mins = 0;
    queue<pair<int,int>> q;
    for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {
        if (g[r][c] == 2) q.push({r, c});
        else if (g[r][c] == 1) fresh++;
    }
    int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
    while (!q.empty() && fresh > 0) {
        int sz = q.size(); mins++;
        while (sz--) {
            pair<int,int> cur = q.front(); q.pop();
            int r = cur.first, c = cur.second;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] == 1) {
                    g[nr][nc] = 2; fresh--; q.push({nr, nc});
                }
            }
        }
    }
    return fresh == 0 ? mins : -1;
}

int main() {
    int m, n; cin >> m >> n;
    vector<vector<int>> g(m, vector<int>(n));
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) cin >> g[i][j];
    cout << orangesRotting(g) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int orangesRotting(int[][] g) {
        // Write your code here
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt();
        int[][] g = new int[m][n];
        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) g[i][j] = sc.nextInt();
        System.out.println(orangesRotting(g));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int orangesRotting(int[][] g) {
        int m = g.length, n = g[0].length, fresh = 0, mins = 0;
        Queue<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {
            if (g[r][c] == 2) q.offer(new int[]{r, c});
            else if (g[r][c] == 1) fresh++;
        }
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty() && fresh > 0) {
            int sz = q.size(); mins++;
            while (sz-- > 0) {
                int[] cur = q.poll();
                for (int[] d : dirs) {
                    int nr = cur[0] + d[0], nc = cur[1] + d[1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] == 1) {
                        g[nr][nc] = 2; fresh--; q.offer(new int[]{nr, nc});
                    }
                }
            }
        }
        return fresh == 0 ? mins : -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt();
        int[][] g = new int[m][n];
        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) g[i][j] = sc.nextInt();
        System.out.println(orangesRotting(g));
    }
}`,
    jsStart: `const fs = require("fs");

function orangesRotting(g) {
  // Write your code here
  return -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const m = t[0], n = t[1], g = [];
for (let i = 0; i < m; i++) g.push(t.slice(2 + i*n, 2 + (i+1)*n));
console.log(orangesRotting(g));`,
    jsSol: `const fs = require("fs");

function orangesRotting(g) {
  const m = g.length, n = g[0].length, q = [], dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  let fresh = 0, mins = 0, h = 0;
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {
    if (g[r][c] === 2) q.push([r, c]);
    else if (g[r][c] === 1) fresh++;
  }
  while (h < q.length && fresh > 0) {
    const sz = q.length - h; mins++;
    for (let i = 0; i < sz; i++) {
      const [r, c] = q[h++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] === 1) {
          g[nr][nc] = 2; fresh--; q.push([nr, nc]);
        }
      }
    }
  }
  return fresh === 0 ? mins : -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const m = t[0], n = t[1], g = [];
for (let i = 0; i < m; i++) g.push(t.slice(2 + i*n, 2 + (i+1)*n));
console.log(orangesRotting(g));`,
  }),

  buildProblem({
    problemNumber: 78,
    title: "Dijkstra Shortest Path",
    difficulty: "hard",
    tags: "Graph",
    subTags: ["Heaps", "Shortest Path"],
    description:
      "Given a directed weighted graph with n vertices (0..n-1), m non-negative weighted edges (u, v, w), and source vertex src, find the shortest distance from src to every vertex (-1 if unreachable).\n\nInput Format:\nFirst line: integers n, m, src\nNext m lines: integers u v w\n\nOutput Format:\nn space-separated distances.",
    constraints: ["1 <= n <= 10^4", "0 <= m <= 5 * 10^4", "0 <= w <= 10^5"],
    hints: ["Use a min-priority queue keyed by tentative distance and skip stale entries."],
    editorial: "Standard Dijkstra's algorithm with a binary min-heap computes single-source shortest paths in O((V + E) log V).",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V + E)",
    visible: [
      { input: "4 5 0\n0 1 4\n0 2 1\n2 1 2\n1 3 1\n2 3 5", output: "0 3 1 4", explanation: "0->2->1->3 has total weight 1+2+1=4." },
      { input: "3 1 0\n0 1 7", output: "0 7 -1", explanation: "Vertex 2 is unreachable." },
    ],
    hidden: [
      { input: "1 0 0", output: "0" },
      { input: "4 4 1\n0 1 2\n1 2 3\n2 3 4\n1 3 10", output: "-1 0 3 7" },
      { input: "3 3 0\n0 1 10\n0 1 2\n1 2 3", output: "0 2 5" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

vector<long long> dijkstra(int n, vector<tuple<int,int,int>>& edges, int src) {
    // Write your code here
    return vector<long long>(n, -1);
}

int main() {
    int n, m, src; cin >> n >> m >> src;
    vector<tuple<int,int,int>> e(m);
    for (int i = 0, u, v, w; i < m; i++) { cin >> u >> v >> w; e[i] = make_tuple(u, v, w); }
    auto d = dijkstra(n, e, src);
    for (int i = 0; i < n; i++) cout << d[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

vector<long long> dijkstra(int n, vector<tuple<int,int,int>>& edges, int src) {
    vector<vector<pair<int,int>>> adj(n);
    for (auto &e : edges) adj[get<0>(e)].push_back({get<1>(e), get<2>(e)});
    const long long INF = 4e18;
    vector<long long> dist(n, INF);
    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<pair<long long,int>>> pq;
    dist[src] = 0; pq.push({0, src});
    while (!pq.empty()) {
        pair<long long,int> cur = pq.top(); pq.pop();
        long long d = cur.first; int u = cur.second;
        if (d > dist[u]) continue;
        for (auto &nx : adj[u]) {
            int v = nx.first, w = nx.second;
            if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
        }
    }
    for (int i = 0; i < n; i++) if (dist[i] == INF) dist[i] = -1;
    return dist;
}

int main() {
    int n, m, src; cin >> n >> m >> src;
    vector<tuple<int,int,int>> e(m);
    for (int i = 0, u, v, w; i < m; i++) { cin >> u >> v >> w; e[i] = make_tuple(u, v, w); }
    auto d = dijkstra(n, e, src);
    for (int i = 0; i < n; i++) cout << d[i] << (i + 1 < n ? " " : "");
    cout << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long[] dijkstra(int n, int[][] edges, int src) {
        // Write your code here
        return new long[n];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), src = sc.nextInt();
        int[][] e = new int[m][3];
        for (int i = 0; i < m; i++) { e[i][0] = sc.nextInt(); e[i][1] = sc.nextInt(); e[i][2] = sc.nextInt(); }
        long[] d = dijkstra(n, e, src);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(d[i]); }
        System.out.println(sb.toString());
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long[] dijkstra(int n, int[][] edges, int src) {
        List<int[]>[] adj = new List[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int[] e : edges) adj[e[0]].add(new int[]{e[1], e[2]});
        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.offer(new long[]{0, src});
        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0]; int u = (int) cur[1];
            if (d > dist[u]) continue;
            for (int[] e : adj[u]) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    pq.offer(new long[]{dist[e[0]], e[0]});
                }
            }
        }
        for (int i = 0; i < n; i++) if (dist[i] == Long.MAX_VALUE) dist[i] = -1;
        return dist;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), src = sc.nextInt();
        int[][] e = new int[m][3];
        for (int i = 0; i < m; i++) { e[i][0] = sc.nextInt(); e[i][1] = sc.nextInt(); e[i][2] = sc.nextInt(); }
        long[] d = dijkstra(n, e, src);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(d[i]); }
        System.out.println(sb.toString());
    }
}`,
    jsStart: `const fs = require("fs");

function dijkstra(n, edges, src) {
  // Write your code here
  return new Array(n).fill(-1);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const [n, m, src] = t, edges = [];
for (let i = 0; i < m; i++) edges.push([t[3 + 3*i], t[4 + 3*i], t[5 + 3*i]]);
console.log(dijkstra(n, edges, src).join(" "));`,
    jsSol: `const fs = require("fs");

function dijkstra(n, edges, src) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);
  const dist = new Array(n).fill(Infinity), heap = [[0, src]];
  dist[src] = 0;
  const push = (it) => {
    heap.push(it);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]]; i = p;
    }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last; let i = 0;
      while (true) {
        let s = i, l = 2*i+1, r = 2*i+2;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]]; i = s;
      }
    }
    return top;
  };
  while (heap.length) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) if (d + w < dist[v]) { dist[v] = d + w; push([dist[v], v]); }
  }
  return dist.map(d => d === Infinity ? -1 : d);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const [n, m, src] = t, edges = [];
for (let i = 0; i < m; i++) edges.push([t[3 + 3*i], t[4 + 3*i], t[5 + 3*i]]);
console.log(dijkstra(n, edges, src).join(" "));`,
  }),

  // ======================== 14. DYNAMIC PROGRAMMING (79-84) ========================
  buildProblem({
    problemNumber: 79,
    title: "Climbing Stairs",
    difficulty: "easy",
    tags: "Dynamic Programming",
    subTags: ["Math"],
    description:
      "You are climbing a staircase of n steps. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?\n\nInput Format:\nSingle integer n.\n\nOutput Format:\nSingle integer number of ways.",
    constraints: ["1 <= n <= 45"],
    hints: ["ways(n) = ways(n - 1) + ways(n - 2)."],
    editorial: "Base cases ways(1)=1, ways(2)=2; iterate bottom-up tracking the previous two values in O(1) space.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "2", output: "2", explanation: "1+1 or 2." },
      { input: "3", output: "3", explanation: "1+1+1, 1+2, or 2+1." },
    ],
    hidden: [
      { input: "1", output: "1" },
      { input: "5", output: "8" },
      { input: "10", output: "89" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long climbStairs(int n) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    cout << climbStairs(n) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long climbStairs(int n) {
    if (n <= 2) return n;
    long long a = 1, b = 2;
    for (int i = 3; i <= n; i++) { long long c = a + b; a = b; b = c; }
    return b;
}

int main() {
    int n; cin >> n;
    cout << climbStairs(n) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long climbStairs(int n) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(climbStairs(sc.nextInt()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long climbStairs(int n) {
        if (n <= 2) return n;
        long a = 1, b = 2;
        for (int i = 3; i <= n; i++) { long c = a + b; a = b; b = c; }
        return b;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(climbStairs(sc.nextInt()));
    }
}`,
    jsStart: `const fs = require("fs");

function climbStairs(n) {
  // Write your code here
  return 0;
}

console.log(climbStairs(Number(fs.readFileSync(0, "utf8").trim())));`,
    jsSol: `const fs = require("fs");

function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

console.log(climbStairs(Number(fs.readFileSync(0, "utf8").trim())));`,
  }),

  buildProblem({
    problemNumber: 80,
    title: "House Robber",
    difficulty: "medium",
    tags: "Dynamic Programming",
    subTags: ["Array"],
    description:
      "You cannot rob two adjacent houses. Given an integer array nums representing money in each house, return the maximum amount of money you can rob.\n\nInput Format:\nFirst line: integer n\nSecond line: n non-negative integers\n\nOutput Format:\nSingle integer maximum loot.",
    constraints: ["1 <= n <= 10^4", "0 <= nums[i] <= 10^4"],
    hints: ["At house i, either skip it (keep prev1) or rob it (nums[i] + prev2)."],
    editorial: "State transition: dp[i] = max(dp[i-1], nums[i] + dp[i-2]), compressed to two variables in O(1) space.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "4\n1 2 3 1", output: "4", explanation: "Rob house 0 (1) and house 2 (3) = 4." },
      { input: "5\n2 7 9 3 1", output: "12", explanation: "Rob 2 + 9 + 1 = 12." },
    ],
    hidden: [
      { input: "1\n10", output: "10" },
      { input: "2\n5 10", output: "10" },
      { input: "4\n2 1 1 2", output: "4" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long rob(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << rob(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long rob(vector<int>& nums) {
    long long prev2 = 0, prev1 = 0;
    for (int x : nums) {
        long long cur = max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << rob(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long rob(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(rob(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long rob(int[] nums) {
        long prev2 = 0, prev1 = 0;
        for (int x : nums) {
            long cur = Math.max(prev1, prev2 + x);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(rob(a));
    }
}`,
    jsStart: `const fs = require("fs");

function rob(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(rob(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const x of nums) {
    const cur = Math.max(prev1, prev2 + x);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(rob(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 81,
    title: "Coin Change",
    difficulty: "medium",
    tags: "Dynamic Programming",
    subTags: ["Unbounded Knapsack"],
    description:
      "Given n coin denominations and an integer amount, return the fewest number of coins needed to make up that amount, or -1 if impossible.\n\nInput Format:\nFirst line: integers n and amount\nSecond line: n positive integers\n\nOutput Format:\nMinimum number of coins or -1.",
    constraints: ["1 <= n <= 20", "0 <= amount <= 10^4"],
    hints: ["dp[a] = min(dp[a], 1 + dp[a - coin]) for every coin <= a."],
    editorial: "Bottom-up 1D DP initialized to amount + 1 (infinity) with dp[0] = 0 solves unbounded minimum coin change in O(n * amount).",
    timeComplexity: "O(n * amount)",
    spaceComplexity: "O(amount)",
    visible: [
      { input: "3 11\n1 2 5", output: "3", explanation: "11 = 5 + 5 + 1 uses 3 coins." },
      { input: "1 3\n2", output: "-1", explanation: "Cannot form 3 using only 2s." },
    ],
    hidden: [
      { input: "1 0\n1", output: "0" },
      { input: "3 6\n1 3 4", output: "2" },
      { input: "2 7\n3 5", output: "-1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int coinChange(vector<int>& coins, int amount) {
    // Write your code here
    return -1;
}

int main() {
    int n, amt; cin >> n >> amt;
    vector<int> c(n);
    for (int i = 0; i < n; i++) cin >> c[i];
    cout << coinChange(c, amt) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int coinChange(vector<int>& coins, int amount) {
    int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (c <= a) dp[a] = min(dp[a], 1 + dp[a - c]);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}

int main() {
    int n, amt; cin >> n >> amt;
    vector<int> c(n);
    for (int i = 0; i < n; i++) cin >> c[i];
    cout << coinChange(c, amt) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int coinChange(int[] coins, int amount) {
        // Write your code here
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), amt = sc.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = sc.nextInt();
        System.out.println(coinChange(c, amt));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), amt = sc.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = sc.nextInt();
        System.out.println(coinChange(c, amt));
    }
}`,
    jsStart: `const fs = require("fs");

function coinChange(coins, amount) {
  // Write your code here
  return -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(coinChange(t.slice(2, 2 + t[0]), t[1]));`,
    jsSol: `const fs = require("fs");

function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(amount + 1);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
  }
  return dp[amount] > amount ? -1 : dp[amount];
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(coinChange(t.slice(2, 2 + t[0]), t[1]));`,
  }),

  buildProblem({
    problemNumber: 82,
    title: "Longest Increasing Subsequence",
    difficulty: "medium",
    tags: "Dynamic Programming",
    subTags: ["Binary Search"],
    description:
      "Given an integer array nums, return the length of the longest strictly increasing subsequence.\n\nInput Format:\nFirst line: integer n\nSecond line: n space-separated integers\n\nOutput Format:\nSingle integer length of LIS.",
    constraints: ["1 <= n <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    hints: ["Patience sorting maintains tails[len] = smallest possible tail of an increasing subsequence of length len + 1."],
    editorial: "Maintain an array tails; for each x, binary search the first element >= x in tails and replace it (or append x if larger than all).",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "8\n10 9 2 5 3 7 101 18", output: "4", explanation: "LIS is [2, 3, 7, 101] of length 4." },
      { input: "6\n0 1 0 3 2 3", output: "4", explanation: "LIS is [0, 1, 2, 3]." },
    ],
    hidden: [
      { input: "7\n7 7 7 7 7 7 7", output: "1" },
      { input: "1\n42", output: "1" },
      { input: "5\n5 4 3 2 1", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLIS(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << lengthOfLIS(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << lengthOfLIS(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int lengthOfLIS(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(lengthOfLIS(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;
        for (int x : nums) {
            int l = 0, r = size;
            while (l < r) {
                int m = (l + r) / 2;
                if (tails[m] < x) l = m + 1;
                else r = m;
            }
            tails[l] = x;
            if (l == size) size++;
        }
        return size;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(lengthOfLIS(a));
    }
}`,
    jsStart: `const fs = require("fs");

function lengthOfLIS(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(lengthOfLIS(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let l = 0, r = tails.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (tails[m] < x) l = m + 1;
      else r = m;
    }
    tails[l] = x;
  }
  return tails.length;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(lengthOfLIS(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 83,
    title: "Longest Common Subsequence",
    difficulty: "medium",
    tags: "Dynamic Programming",
    subTags: ["String"],
    description:
      "Given two strings text1 and text2, return the length of their longest common subsequence (0 if none exists).\n\nInput Format:\nFirst line: string text1\nSecond line: string text2\n\nOutput Format:\nSingle integer LCS length.",
    constraints: ["1 <= text1.length, text2.length <= 1000"],
    hints: ["If text1[i-1] == text2[j-1], dp[i][j] = 1 + dp[i-1][j-1]; else max(dp[i-1][j], dp[i][j-1])."],
    editorial: "2D DP table (compressible to 1D row) compares characters of both strings in O(m * n).",
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(min(m, n))",
    visible: [
      { input: "abcde\nace", output: "3", explanation: "LCS is 'ace' of length 3." },
      { input: "abc\ndef", output: "0", explanation: "No common characters." },
    ],
    hidden: [
      { input: "abc\nabc", output: "3" },
      { input: "aggtab\ngxtxayb", output: "4" },
      { input: "a\na", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int longestCommonSubsequence(const string& a, const string& b) {
    // Write your code here
    return 0;
}

int main() {
    string a, b; cin >> a >> b;
    cout << longestCommonSubsequence(a, b) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int longestCommonSubsequence(const string& a, const string& b) {
    int m = a.size(), n = b.size();
    vector<int> dp(n + 1, 0);
    for (int i = 1; i <= m; i++) {
        int prev = 0;
        for (int j = 1; j <= n; j++) {
            int tmp = dp[j];
            if (a[i - 1] == b[j - 1]) dp[j] = 1 + prev;
            else dp[j] = max(dp[j], dp[j - 1]);
            prev = tmp;
        }
    }
    return dp[n];
}

int main() {
    string a, b; cin >> a >> b;
    cout << longestCommonSubsequence(a, b) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int longestCommonSubsequence(String a, String b) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(longestCommonSubsequence(sc.next(), sc.next()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int longestCommonSubsequence(String a, String b) {
        int m = a.length(), n = b.length();
        int[] dp = new int[n + 1];
        for (int i = 1; i <= m; i++) {
            int prev = 0;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[j] = 1 + prev;
                else dp[j] = Math.max(dp[j], dp[j - 1]);
                prev = tmp;
            }
        }
        return dp[n];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(longestCommonSubsequence(sc.next(), sc.next()));
    }
}`,
    jsStart: `const fs = require("fs");

function longestCommonSubsequence(a, b) {
  // Write your code here
  return 0;
}

const [a, b] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(longestCommonSubsequence(a, b));`,
    jsSol: `const fs = require("fs");

function longestCommonSubsequence(a, b) {
  const m = a.length, n = b.length, dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= m; i++) {
    let prev = 0;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      if (a[i - 1] === b[j - 1]) dp[j] = 1 + prev;
      else dp[j] = Math.max(dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[n];
}

const [a, b] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(longestCommonSubsequence(a, b));`,
  }),

  buildProblem({
    problemNumber: 84,
    title: "Edit Distance",
    difficulty: "hard",
    tags: "Dynamic Programming",
    subTags: ["String"],
    description:
      "Given two strings word1 and word2, return the minimum number of operations (insert, delete, or replace a character) required to convert word1 to word2.\n\nInput Format:\nFirst line: string word1\nSecond line: string word2\n\nOutput Format:\nSingle integer minimum edit distance.",
    constraints: ["0 <= word1.length, word2.length <= 500"],
    hints: ["dp[i][j] = edit distance between word1[0..i) and word2[0..j)."],
    editorial: "When chars match, dp[i][j] = dp[i-1][j-1]. Otherwise 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).",
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "horse\nros", output: "3", explanation: "horse -> rorse -> rose -> ros." },
      { input: "intention\nexecution", output: "5", explanation: "5 operations convert intention to execution." },
    ],
    hidden: [
      { input: "abc\nabc", output: "0" },
      { input: "kitten\nsitting", output: "3" },
      { input: "a\nb", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int minDistance(const string& w1, const string& w2) {
    // Write your code here
    return 0;
}

int main() {
    string a, b; cin >> a >> b;
    cout << minDistance(a, b) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int minDistance(const string& w1, const string& w2) {
    int m = w1.size(), n = w2.size();
    vector<int> dp(n + 1);
    iota(dp.begin(), dp.end(), 0);
    for (int i = 1; i <= m; i++) {
        int prev = dp[0];
        dp[0] = i;
        for (int j = 1; j <= n; j++) {
            int tmp = dp[j];
            if (w1[i - 1] == w2[j - 1]) dp[j] = prev;
            else dp[j] = 1 + min({prev, dp[j], dp[j - 1]});
            prev = tmp;
        }
    }
    return dp[n];
}

int main() {
    string a, b; cin >> a >> b;
    cout << minDistance(a, b) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int minDistance(String w1, String w2) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(minDistance(sc.next(), sc.next()));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int minDistance(String w1, String w2) {
        int m = w1.length(), n = w2.length();
        int[] dp = new int[n + 1];
        for (int j = 0; j <= n; j++) dp[j] = j;
        for (int i = 1; i <= m; i++) {
            int prev = dp[0]; dp[0] = i;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (w1.charAt(i - 1) == w2.charAt(j - 1)) dp[j] = prev;
                else dp[j] = 1 + Math.min(prev, Math.min(dp[j], dp[j - 1]));
                prev = tmp;
            }
        }
        return dp[n];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(minDistance(sc.next(), sc.next()));
    }
}`,
    jsStart: `const fs = require("fs");

function minDistance(w1, w2) {
  // Write your code here
  return 0;
}

const [a, b] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(minDistance(a, b));`,
    jsSol: `const fs = require("fs");

function minDistance(w1, w2) {
  const m = w1.length, n = w2.length;
  const dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0]; dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      if (w1[i - 1] === w2[j - 1]) dp[j] = prev;
      else dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[n];
}

const [a, b] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);
console.log(minDistance(a, b));`,
  }),

  // ======================== 15. GREEDY (85-90) ========================
  buildProblem({
    problemNumber: 85,
    title: "Assign Cookies",
    difficulty: "easy",
    tags: "Greedy",
    subTags: ["Sorting", "Two Pointers"],
    description:
      "You have n children with greed factors g[i] and m cookies with sizes s[j]. Each child gets at most one cookie, and child i is content if s[j] >= g[i]. Maximize the number of content children.\n\nInput Format:\nFirst line: integers n and m\nSecond line: n integers (greed)\nThird line: m integers (sizes)\n\nOutput Format:\nMaximum number of content children.",
    constraints: ["1 <= n, m <= 3 * 10^4"],
    hints: ["Sort both arrays and match the smallest sufficient cookie to the least greedy child."],
    editorial: "Sort greed and cookie sizes ascending. Use two pointers i and j; whenever s[j] >= g[i], satisfy child i and advance both.",
    timeComplexity: "O(n log n + m log m)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "3 2\n1 2 3\n1 1", output: "1", explanation: "Only child with greed 1 can be satisfied." },
      { input: "2 3\n1 2\n1 2 3", output: "2", explanation: "Both children can be satisfied." },
    ],
    hidden: [
      { input: "3 3\n10 9 8\n5 6 7", output: "0" },
      { input: "4 4\n1 2 3 4\n4 3 2 1", output: "4" },
      { input: "1 1\n5\n5", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int findContentChildren(vector<int>& g, vector<int>& s) {
    // Write your code here
    return 0;
}

int main() {
    int n, m; cin >> n >> m;
    vector<int> g(n), s(m);
    for (int i = 0; i < n; i++) cin >> g[i];
    for (int i = 0; i < m; i++) cin >> s[i];
    cout << findContentChildren(g, s) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int findContentChildren(vector<int>& g, vector<int>& s) {
    sort(g.begin(), g.end());
    sort(s.begin(), s.end());
    int i = 0, j = 0;
    while (i < (int)g.size() && j < (int)s.size()) {
        if (s[j] >= g[i]) i++;
        j++;
    }
    return i;
}

int main() {
    int n, m; cin >> n >> m;
    vector<int> g(n), s(m);
    for (int i = 0; i < n; i++) cin >> g[i];
    for (int i = 0; i < m; i++) cin >> s[i];
    cout << findContentChildren(g, s) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int findContentChildren(int[] g, int[] s) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        int[] g = new int[n], s = new int[m];
        for (int i = 0; i < n; i++) g[i] = sc.nextInt();
        for (int i = 0; i < m; i++) s[i] = sc.nextInt();
        System.out.println(findContentChildren(g, s));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int findContentChildren(int[] g, int[] s) {
        Arrays.sort(g); Arrays.sort(s);
        int i = 0, j = 0;
        while (i < g.length && j < s.length) {
            if (s[j] >= g[i]) i++;
            j++;
        }
        return i;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        int[] g = new int[n], s = new int[m];
        for (int i = 0; i < n; i++) g[i] = sc.nextInt();
        for (int i = 0; i < m; i++) s[i] = sc.nextInt();
        System.out.println(findContentChildren(g, s));
    }
}`,
    jsStart: `const fs = require("fs");

function findContentChildren(g, s) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], m = t[1];
console.log(findContentChildren(t.slice(2, 2 + n), t.slice(2 + n, 2 + n + m)));`,
    jsSol: `const fs = require("fs");

function findContentChildren(g, s) {
  g.sort((a, b) => a - b); s.sort((a, b) => a - b);
  let i = 0, j = 0;
  while (i < g.length && j < s.length) {
    if (s[j] >= g[i]) i++;
    j++;
  }
  return i;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], m = t[1];
console.log(findContentChildren(t.slice(2, 2 + n), t.slice(2 + n, 2 + n + m)));`,
  }),

  buildProblem({
    problemNumber: 86,
    title: "Jump Game",
    difficulty: "medium",
    tags: "Greedy",
    subTags: ["Array"],
    description:
      "You are given an integer array nums where nums[i] represents your maximum jump length from index i. Starting at index 0, return true if you can reach the last index, or false otherwise.\n\nInput Format:\nFirst line: integer n\nSecond line: n non-negative integers\n\nOutput Format:\ntrue or false",
    constraints: ["1 <= n <= 10^4"],
    hints: ["Track the farthest reachable index as you scan left to right."],
    editorial: "Maintain maxReach = 0. If i > maxReach return false; otherwise update maxReach = max(maxReach, i + nums[i]).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5\n2 3 1 1 4", output: "true", explanation: "Jump 1 step from 0 to 1, then 3 steps to 4." },
      { input: "5\n3 2 1 0 4", output: "false", explanation: "Always stuck at index 3." },
    ],
    hidden: [
      { input: "1\n0", output: "true" },
      { input: "2\n0 1", output: "false" },
      { input: "4\n2 0 1 0", output: "true" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

bool canJump(vector<int>& nums) {
    // Write your code here
    return false;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << (canJump(a) ? "true" : "false") << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

bool canJump(vector<int>& nums) {
    int reach = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (i > reach) return false;
        reach = max(reach, i + nums[i]);
    }
    return true;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << (canJump(a) ? "true" : "false") << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static boolean canJump(int[] nums) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(canJump(a) ? "true" : "false");
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static boolean canJump(int[] nums) {
        int reach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > reach) return false;
            reach = Math.max(reach, i + nums[i]);
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(canJump(a) ? "true" : "false");
    }
}`,
    jsStart: `const fs = require("fs");

function canJump(nums) {
  // Write your code here
  return false;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(canJump(t.slice(1, 1 + t[0])) ? "true" : "false");`,
    jsSol: `const fs = require("fs");

function canJump(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(canJump(t.slice(1, 1 + t[0])) ? "true" : "false");`,
  }),

  buildProblem({
    problemNumber: 87,
    title: "Jump Game II",
    difficulty: "medium",
    tags: "Greedy",
    subTags: ["Array"],
    description:
      "Given an array nums where you can always reach the last index, return the minimum number of jumps to reach index n - 1 from index 0.\n\nInput Format:\nFirst line: integer n\nSecond line: n non-negative integers\n\nOutput Format:\nMinimum number of jumps.",
    constraints: ["1 <= n <= 10^4"],
    hints: ["Treat each jump as a BFS level: track currentEnd and farthest reachable within that level."],
    editorial: "Greedy level-based traversal increments jumps whenever i reaches currentEnd, setting currentEnd = farthest.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5\n2 3 1 1 4", output: "2", explanation: "Jump 0 -> 1 -> 4." },
      { input: "5\n2 3 0 1 4", output: "2", explanation: "Jump 0 -> 1 -> 4." },
    ],
    hidden: [
      { input: "1\n0", output: "0" },
      { input: "4\n1 1 1 1", output: "3" },
      { input: "5\n4 1 1 1 1", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int jump(vector<int>& nums) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << jump(a) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int jump(vector<int>& nums) {
    int jumps = 0, curEnd = 0, farthest = 0;
    for (int i = 0; i < (int)nums.size() - 1; i++) {
        farthest = max(farthest, i + nums[i]);
        if (i == curEnd) { jumps++; curEnd = farthest; }
    }
    return jumps;
}

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << jump(a) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int jump(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(jump(a));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int jump(int[] nums) {
        int jumps = 0, curEnd = 0, farthest = 0;
        for (int i = 0; i < nums.length - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == curEnd) { jumps++; curEnd = farthest; }
        }
        return jumps;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(jump(a));
    }
}`,
    jsStart: `const fs = require("fs");

function jump(nums) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(jump(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function jump(nums) {
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) { jumps++; curEnd = farthest; }
  }
  return jumps;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(jump(t.slice(1, 1 + t[0])));`,
  }),

  buildProblem({
    problemNumber: 88,
    title: "Gas Station",
    difficulty: "medium",
    tags: "Greedy",
    subTags: ["Array"],
    description:
      "There are n gas stations in a circle. Station i provides gas[i] fuel and costs cost[i] to reach station (i + 1) % n. Return the starting station index to complete the circuit clockwise, or -1 if impossible.\n\nInput Format:\nFirst line: integer n\nSecond line: n integers (gas)\nThird line: n integers (cost)\n\nOutput Format:\nStarting index or -1.",
    constraints: ["1 <= n <= 10^5"],
    hints: ["If total gas < total cost, return -1.", "Whenever tank drops below 0, none of the stations from start..i can be the start; reset start = i + 1."],
    editorial: "Single pass tracks total surplus and current tank. If total >= 0, the greedy reset index is guaranteed to complete the full loop.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "5\n1 2 3 4 5\n3 4 5 1 2", output: "3", explanation: "Starting at index 3 completes the loop." },
      { input: "3\n2 3 4\n3 4 3", output: "-1", explanation: "Total gas 9 < total cost 10." },
    ],
    hidden: [
      { input: "1\n5\n4", output: "0" },
      { input: "4\n5 1 2 3\n4 4 1 5", output: "-1" },
      { input: "4\n3 1 1 5\n2 2 2 4", output: "3" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    // Write your code here
    return -1;
}

int main() {
    int n; cin >> n;
    vector<int> g(n), c(n);
    for (int i = 0; i < n; i++) cin >> g[i];
    for (int i = 0; i < n; i++) cin >> c[i];
    cout << canCompleteCircuit(g, c) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    long long total = 0, tank = 0;
    int start = 0;
    for (int i = 0; i < (int)gas.size(); i++) {
        int diff = gas[i] - cost[i];
        total += diff; tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
}

int main() {
    int n; cin >> n;
    vector<int> g(n), c(n);
    for (int i = 0; i < n; i++) cin >> g[i];
    for (int i = 0; i < n; i++) cin >> c[i];
    cout << canCompleteCircuit(g, c) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int canCompleteCircuit(int[] gas, int[] cost) {
        // Write your code here
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] g = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) g[i] = sc.nextInt();
        for (int i = 0; i < n; i++) c[i] = sc.nextInt();
        System.out.println(canCompleteCircuit(g, c));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int canCompleteCircuit(int[] gas, int[] cost) {
        long total = 0, tank = 0;
        int start = 0;
        for (int i = 0; i < gas.length; i++) {
            int diff = gas[i] - cost[i];
            total += diff; tank += diff;
            if (tank < 0) { start = i + 1; tank = 0; }
        }
        return total >= 0 ? start : -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] g = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) g[i] = sc.nextInt();
        for (int i = 0; i < n; i++) c[i] = sc.nextInt();
        System.out.println(canCompleteCircuit(g, c));
    }
}`,
    jsStart: `const fs = require("fs");

function canCompleteCircuit(gas, cost) {
  // Write your code here
  return -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0];
console.log(canCompleteCircuit(t.slice(1, 1 + n), t.slice(1 + n, 1 + 2*n)));`,
    jsSol: `const fs = require("fs");

function canCompleteCircuit(gas, cost) {
  let total = 0, tank = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff; tank += diff;
    if (tank < 0) { start = i + 1; tank = 0; }
  }
  return total >= 0 ? start : -1;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0];
console.log(canCompleteCircuit(t.slice(1, 1 + n), t.slice(1 + n, 1 + 2*n)));`,
  }),

  buildProblem({
    problemNumber: 89,
    title: "Non-overlapping Intervals",
    difficulty: "medium",
    tags: "Greedy",
    subTags: ["Sorting", "Intervals"],
    description:
      "Given n intervals [start, end], return the minimum number of intervals you need to remove to make the rest non-overlapping (touching at endpoints like [1,2] and [2,3] is allowed).\n\nInput Format:\nFirst line: integer n\nNext n lines: integers start end\n\nOutput Format:\nMinimum number of removals.",
    constraints: ["1 <= n <= 10^5"],
    hints: ["Sort intervals by their end time ascending (classic activity selection)."],
    editorial: "Greedily keep intervals with the earliest end time; increment removal count whenever an interval starts before the last kept end.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1)",
    visible: [
      { input: "4\n1 2\n2 3\n3 4\n1 3", output: "1", explanation: "Remove [1,3] and the remaining 3 are non-overlapping." },
      { input: "3\n1 2\n1 2\n1 2", output: "2", explanation: "Keep one [1,2] and remove two." },
    ],
    hidden: [
      { input: "2\n1 2\n2 3", output: "0" },
      { input: "1\n0 5", output: "0" },
      { input: "4\n1 10\n2 3\n3 4\n4 5", output: "1" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

int eraseOverlapIntervals(vector<pair<int,int>>& iv) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<pair<int,int>> iv(n);
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    cout << eraseOverlapIntervals(iv) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

int eraseOverlapIntervals(vector<pair<int,int>>& iv) {
    sort(iv.begin(), iv.end(), [](const pair<int,int>& a, const pair<int,int>& b){ return a.second < b.second; });
    int removed = 0, lastEnd = INT_MIN;
    for (auto &p : iv) {
        if (p.first >= lastEnd) lastEnd = p.second;
        else removed++;
    }
    return removed;
}

int main() {
    int n; cin >> n;
    vector<pair<int,int>> iv(n);
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    cout << eraseOverlapIntervals(iv) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static int eraseOverlapIntervals(int[][] iv) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] iv = new int[n][2];
        for (int i = 0; i < n; i++) { iv[i][0] = sc.nextInt(); iv[i][1] = sc.nextInt(); }
        System.out.println(eraseOverlapIntervals(iv));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static int eraseOverlapIntervals(int[][] iv) {
        Arrays.sort(iv, Comparator.comparingInt(a -> a[1]));
        int removed = 0, lastEnd = Integer.MIN_VALUE;
        for (int[] p : iv) {
            if (p[0] >= lastEnd) lastEnd = p[1];
            else removed++;
        }
        return removed;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] iv = new int[n][2];
        for (int i = 0; i < n; i++) { iv[i][0] = sc.nextInt(); iv[i][1] = sc.nextInt(); }
        System.out.println(eraseOverlapIntervals(iv));
    }
}`,
    jsStart: `const fs = require("fs");

function eraseOverlapIntervals(iv) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], iv = [];
for (let i = 0; i < n; i++) iv.push([t[1 + 2*i], t[2 + 2*i]]);
console.log(eraseOverlapIntervals(iv));`,
    jsSol: `const fs = require("fs");

function eraseOverlapIntervals(iv) {
  iv.sort((a, b) => a[1] - b[1]);
  let removed = 0, lastEnd = -Infinity;
  for (const [s, e] of iv) {
    if (s >= lastEnd) lastEnd = e;
    else removed++;
  }
  return removed;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
const n = t[0], iv = [];
for (let i = 0; i < n; i++) iv.push([t[1 + 2*i], t[2 + 2*i]]);
console.log(eraseOverlapIntervals(iv));`,
  }),

  buildProblem({
    problemNumber: 90,
    title: "Candy Distribution",
    difficulty: "hard",
    tags: "Greedy",
    subTags: ["Array"],
    description:
      "n children stand in a line with ratings. Each child gets at least 1 candy, and children with a higher rating than an immediate neighbor get more candies than that neighbor. Return the minimum total candies needed.\n\nInput Format:\nFirst line: integer n\nSecond line: n integers\n\nOutput Format:\nMinimum total candies.",
    constraints: ["1 <= n <= 2 * 10^4"],
    hints: ["Do two passes: left-to-right to satisfy left neighbors, then right-to-left to satisfy right neighbors."],
    editorial: "Initialize candies[i] = 1. Left pass: if r[i] > r[i-1], c[i] = c[i-1] + 1. Right pass: if r[i] > r[i+1], c[i] = max(c[i], c[i+1] + 1).",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    visible: [
      { input: "3\n1 0 2", output: "5", explanation: "Allocate [2, 1, 2] candies = 5." },
      { input: "3\n1 2 2", output: "4", explanation: "Allocate [1, 2, 1] candies = 4." },
    ],
    hidden: [
      { input: "1\n10", output: "1" },
      { input: "5\n1 3 4 5 2", output: "11" },
      { input: "4\n5 4 3 2", output: "10" },
    ],
    cppStart: `#include <bits/stdc++.h>
using namespace std;

long long candy(vector<int>& r) {
    // Write your code here
    return 0;
}

int main() {
    int n; cin >> n;
    vector<int> r(n);
    for (int i = 0; i < n; i++) cin >> r[i];
    cout << candy(r) << "\\n";
    return 0;
}`,
    cppSol: `#include <bits/stdc++.h>
using namespace std;

long long candy(vector<int>& r) {
    int n = r.size();
    vector<int> c(n, 1);
    for (int i = 1; i < n; i++) if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;
    for (int i = n - 2; i >= 0; i--) if (r[i] > r[i + 1]) c[i] = max(c[i], c[i + 1] + 1);
    return accumulate(c.begin(), c.end(), 0LL);
}

int main() {
    int n; cin >> n;
    vector<int> r(n);
    for (int i = 0; i < n; i++) cin >> r[i];
    cout << candy(r) << "\\n";
    return 0;
}`,
    javaStart: `import java.util.*;

public class Main {
    public static long candy(int[] r) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = sc.nextInt();
        System.out.println(candy(r));
    }
}`,
    javaSol: `import java.util.*;

public class Main {
    public static long candy(int[] r) {
        int n = r.length;
        int[] c = new int[n];
        Arrays.fill(c, 1);
        for (int i = 1; i < n; i++) if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;
        for (int i = n - 2; i >= 0; i--) if (r[i] > r[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1);
        long sum = 0;
        for (int x : c) sum += x;
        return sum;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = sc.nextInt();
        System.out.println(candy(r));
    }
}`,
    jsStart: `const fs = require("fs");

function candy(r) {
  // Write your code here
  return 0;
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(candy(t.slice(1, 1 + t[0])));`,
    jsSol: `const fs = require("fs");

function candy(r) {
  const n = r.length, c = new Array(n).fill(1);
  for (let i = 1; i < n; i++) if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;
  for (let i = n - 2; i >= 0; i--) if (r[i] > r[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1);
  return c.reduce((a, b) => a + b, 0);
}

const t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(candy(t.slice(1, 1 + t[0])));`,
  }),
];

module.exports = batch5;
