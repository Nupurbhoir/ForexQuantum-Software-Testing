# Project Languages and Usage Overview

## Quick Summary
- **Frontend**: TypeScript/React in `src/` for UI; Tailwind CSS in `src/index.css` for styling.
- **HTML**: `index.html` as the SPA entry.
- **DSA Core**: C++ header-only library in `dsa_cpp/dsa.hpp`; demo in `dsa_cpp/main.cpp`.
- **Why**: TypeScript for maintainable UI; C++ for performance. Optional WASM bridge for in-browser DSA.
- **Algorithms**: Time series (SMA/EMA/LR/Hybrid), Search/Sort/Select, Graphs (Dijkstra/BFS/DFS/Topo), DSU/LRU/SegmentTree, KMP, Sliding Window, Kadane, Prefix sums.

## Summary
- **Goal**: Provide a concise map of all languages used in this repository, where they are used, why they were chosen, and a short logic summary.
- **Core**: React + TypeScript frontend, Tailwind CSS for styles, C++ for high-performance DSA.
- **Optional**: Future WebAssembly bridge to run C++ DSA in-browser.

## Languages

- **TypeScript / JavaScript**
  - **Where**: `src/` (e.g., `src/App.tsx`, `src/main.tsx`, `src/components/`, `src/utils/`, `src/firebase.ts`), build config (`vite.config.ts`).
  - **Used for**: Frontend UI (React), client logic, service calls (e.g., Firebase), type-safe code sharing.
  - **Logic behind choice**: Type safety improves maintainability; React + Vite provide fast DX and ecosystem maturity.
  - **Notable files**:
    - `src/App.tsx`: Application shell/routing and top-level UI.
    - `src/firebase.ts`: Firebase initialization/config glue (if enabled).
    - `src/index.css`: Global styles entry.

- **HTML**
  - **Where**: `index.html` at project root.
  - **Used for**: App entry document that mounts the React root, loads Vite bundles.
  - **Logic behind choice**: Minimal shell; Vite injects scripts and handles HMR.

- **CSS (Tailwind CSS)**
  - **Where**: `src/index.css`, `tailwind.config.js`, `postcss.config.js`.
  - **Used for**: Utility-first styling across the React UI.
  - **Logic behind choice**: Rapid styling, consistent design tokens, low CSS specificity issues.

- **C++**
  - **Where**: `dsa_cpp/` (`dsa_cpp/dsa.hpp`, `dsa_cpp/main.cpp`, `dsa_cpp/README.md`).
  - **Used for**: Data Structures & Algorithms implementations with performance characteristics close to metal.
  - **Logic behind choice**: Deterministic performance, easy to port to WebAssembly, mirrors Python DSA that was replaced.
  - **Run locally**:
    - Build: `clang++ -std=c++17 -O2 -Wall -Wextra -pedantic dsa_cpp/main.cpp -o dsa_cpp/demo`
    - Run: `./dsa_cpp/demo`
  - **Future (optional)**: Compile to WASM to call from the React app.

- **JSON / Config**
  - **Where**: `package.json`, `tsconfig*.json`.
  - **Used for**: Build scripts, dependencies, TypeScript compiler config.
  - **Logic behind choice**: Standard Node/TypeScript tooling conventions.

- **Markdown**
  - **Where**: `dsa_cpp/README.md`, `LANGUAGES.md` (this file).
  - **Used for**: Documentation and developer onboarding.
  - **Logic behind choice**: Human-readable, GitHub-friendly docs.

## DSA Logic Summary
- **Time Series**: `sma`, `ema`, `linear_regression_predict_next`, and `hybrid_predict` combine simplicity with explainability; O(n) time, O(1) extra space.
- **Search/Sort/Select**: `binary_search` O(log n), `merge_sort`/`quick_sort` O(n log n), `quickselect` average O(n).
- **Graphs**: `dijkstra` (weighted shortest path), `bfs`, `dfs_iterative`, `topo_sort_kahn` for classic traversal and DAG ordering.
- **Structures**: `DSU` for connectivity, `LRUCache` for eviction policy, `SegmentTree` for range sums with point updates.
- **Strings**: `kmp_prefix`/`kmp_search` for linear-time pattern matching.
- **Arrays**: Sliding window max (deque) and Kadane’s for max subarray.

## Architectural Rationale
- **Separation of concerns**: Keep algorithms in `dsa_cpp/` to avoid coupling with frontend code.
- **Portability**: Header-only C++ for easy reuse; can be compiled to WASM later for browser runtime.

## Future Extensions
- **WebAssembly bridge**: Expose select C++ functions to the React UI without a backend.
- **Testing**: Add unit tests (e.g., Jest for TS, GoogleTest/Catch2 for C++).
- **Playground**: A React page to run demos for JS and C++ (via WASM), and show basics for HTML/CSS/JS/C++.

## Execution Paths (How code runs)
- **Frontend (TypeScript/React)**
  - Entry: `index.html` mounts `#root` and loads Vite bundles.
  - Bootstrap: `src/main.tsx` renders `src/App.tsx`.
  - UI logic and services live under `src/components/`, `src/services/`, `src/utils/`.

- **C++ DSA (CLI demo today)**
  - Source: `dsa_cpp/dsa.hpp` (header-only), `dsa_cpp/main.cpp` (demo).
  - Build: `clang++ -std=c++17 -O2 -Wall -Wextra -pedantic dsa_cpp/main.cpp -o dsa_cpp/demo`.
  - Run: `./dsa_cpp/demo` prints results matching Python demo semantics.

- **C++ DSA (future WASM, optional)**
  - Build with Emscripten to produce `dsa_wasm.{js,wasm}`.
  - Load from React, call exported functions, render results in the browser.

## Language Tradeoffs and Rationale
- **TypeScript/React**
  - Pros: Type safety, rich ecosystem, fast dev (Vite), great DX.
  - Cons: Browser runtime performance is lower than native/C++ for heavy numeric workloads.
  - Fit: Ideal for UI, orchestration, and light/medium computations.

- **C++**
  - Pros: Predictable performance, low-level control, easy to port to WASM.
  - Cons: More verbose, manual memory patterns if not using STL, separate toolchain.
  - Fit: Compute-heavy DSA (graphs, numeric, data processing) and reusable core library.

- **Tailwind CSS**
  - Pros: Utility classes speed up styling, consistent design tokens.
  - Cons: Class-heavy markup; requires some conventions to stay organized.
  - Fit: Rapid UI iteration with predictable styles.

## DSA Algorithms: Big-O and Notes
- **Time Series**
  - `sma(data, p)`: O(n) time, O(1) extra space using sliding sum. First `p-1` are NaN by design.
  - `ema(data, p)`: O(n) time; exponential smoothing seeded by first value.
  - `linear_regression_predict_next(data)`: O(n) with closed-form sums over index domain.
  - `hybrid_predict`: Weighted blend of LR next, last SMA, last EMA.

- **Search / Sort / Select**
  - `binary_search`: O(log n) on sorted arrays.
  - `merge_sort`: O(n log n), stable, O(n) extra space.
  - `quick_sort`: Average O(n log n), in-place; worst O(n^2) mitigated by partition strategy.
  - `quickselect(k)`: Average O(n) to find kth order statistic.

- **Graphs**
  - `dijkstra`: O((V+E) log V) with binary heap; returns distances from source.
  - `bfs`: O(V+E), unweighted shortest-path levels.
  - `dfs_iterative`: O(V+E), stack-based traversal order.
  - `topo_sort_kahn`: O(V+E), detects cycles if output size < V.

- **Data Structures**
  - `DSU (Union-Find)`: near O(1) amortized `find/union` with path compression + union by rank.
  - `LRUCache`: O(1) `get/put` using hash map + linked list, capacity-based eviction.
  - `SegmentTree` (sum): O(n) build, O(log n) point update and range query.

- **Strings and Arrays**
  - `kmp_search`: O(n+m) for text length n, pattern length m.
  - `sliding_window_max`: O(n) using a deque of indices.
  - `kadane_max_subarray`: O(n), tracks running best.

## File/Module Map
- **Frontend**
  - `index.html`: Root HTML shell for the SPA.
  - `src/main.tsx`: React bootstrap.
  - `src/App.tsx`: Top-level app component and routing.
  - `src/index.css`: Global styles; Tailwind directives.
  - `src/components/`: UI building blocks.
  - `src/utils/`: Helpers, potential JS DSA implementations (future addition).
  - `src/services/`, `src/firebase.ts`: Service integrations and Firebase bootstrap.

- **DSA (C++)**
  - `dsa_cpp/dsa.hpp`: All algorithms (header-only) under `namespace dsa`.
  - `dsa_cpp/main.cpp`: CLI demo invoking algorithms and printing outputs.
  - `dsa_cpp/README.md`: Build/run instructions.

## Security & Performance Considerations
- **Inputs**: Validate periods (e.g., EMA/SMA `period > 0`), indices, and bounds to avoid UB.
- **Numerics**: Handle potential division by near-zero in regression denominator (guarded by epsilon).
- **Complexity**: Prefer linear or n log n algorithms for scalability; avoid quadratic on large inputs.
- **Threading**: Current DSA functions are not inherently parallel; safe to call from single-threaded UI.
- **WASM**: If enabled, carefully marshal inputs/outputs to avoid copies; consider memory growth limits.

## How to Extend
- Add a new algorithm in C++: implement in `dsa_cpp/dsa.hpp`, add a demo call in `dsa_cpp/main.cpp`.
- Add JS/TS equivalent (optional): place in `src/utils/dsa/` and wire a small UI runner.
- Document additions in `dsa_cpp/README.md` and update this file with rationale and complexity.

## One-paragraph Summary
This project uses TypeScript/React and Tailwind to deliver a fast, maintainable UI, while a header-only C++ library (`dsa_cpp/dsa.hpp`) provides high-performance, auditable DSA implementations (timeseries, graphs, strings, arrays, and core structures). The UI can remain decoupled from the algorithm core, with an optional path to compile the C++ library to WebAssembly for in-browser computation. The chosen stack emphasizes clarity (TypeScript), speed (C++), and portability (header-only/WASM), with straightforward extension points for additional algorithms and languages.
