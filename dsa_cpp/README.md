# DSA Module (C++)

This folder contains a standalone, header-only C++ data-structures-and-algorithms library. It does not modify the existing React UI or Firebase code and is now the primary DSA module in this repository.

## Files
- `dsa.hpp`: Header-only library implementing:
  - Time series: SMA, EMA, linear regression next-point, and a hybrid predictor.
  - Searching: Binary search.
  - Graphs: Dijkstra (weighted), BFS, DFS (iterative), Topological sort (Kahn).
  - Sorting/Selection: Merge sort, Quick sort, Quickselect.
  - DSU (Union-Find).
  - LRU Cache (capacity-based eviction).
  - Strings: KMP (prefix function + search).
  - Segment tree (range sum, point update).
  - Sliding window maximum.
  - Kadane's maximum subarray.
  - Prefix sums (1D and 2D) and range queries.
- `main.cpp`: Demo that prints outputs covering the same functionality as the previous Python demo.

## Build
Use clang++ (macOS) or g++ (Linux). C++17 recommended.

```
# From repo root
clang++ -std=c++17 -O2 -Wall -Wextra -pedantic \
  dsa_cpp/main.cpp -o dsa_cpp/demo

# Alternatively with g++
g++ -std=c++17 -O2 -Wall -Wextra -pedantic \
  dsa_cpp/main.cpp -o dsa_cpp/demo
```

## Run
```
./dsa_cpp/demo
```

## Notes
- `dsa.hpp` avoids non-portable headers and should compile on stock clang++/g++.
- The library is header-only: include `#include "dsa.hpp"` in your C++ files.
- You can embed this into services or compile to a static lib later if preferred.
