#include "dsa.hpp"
#include <iostream>

using namespace dsa;

template <class T>
void print_vec(const std::vector<T>& v, const std::string& label){
    std::cout << label << "[";
    for (size_t i=0;i<v.size();++i){ if(i) std::cout << ", "; std::cout << v[i]; }
    std::cout << "]\n";
}

int main(){
    std::vector<double> data = {1.12,1.14,1.13,1.15,1.16,1.18,1.17,1.19,1.20};
    print_vec(sma(data, 3), "SMA(3): ");
    print_vec(ema(data, 3), "EMA(3): ");
    std::cout << "LR next: " << linear_regression_predict_next(data) << "\n";
    auto hp = hybrid_predict(data);
    std::cout << "Hybrid: {pred=" << hp.predicted << ", sma_last=" << hp.sma_last << ", ema_last=" << hp.ema_last << ", slope_next=" << hp.slope_only_next << "}\n";

    std::vector<int> arr = {1,3,5,7,9,11};
    std::cout << "Binary search 7: " << binary_search(arr, 7) << "\n";

    int n = 5;
    std::vector<std::tuple<int,int,double>> edges = {{0,1,2.0},{1,2,2.5},{0,3,1.0},{3,4,1.2},{4,2,1.1}};
    auto dist = dijkstra(n, edges, 0);
    print_vec(dist, "Dijkstra from 0: ");

    std::vector<int> arr2 = {5,1,4,2,8,0,2};
    print_vec(merge_sort(arr2), "Merge sort: ");
    print_vec(quick_sort(arr2), "Quick sort: ");
    std::cout << "Quickselect k=3: " << quickselect(arr2, 3) << "\n";

    DSU dsu(5); dsu.unite(0,1); dsu.unite(3,4);
    std::cout << "DSU find(1)=" << dsu.find(1) << " find(4)=" << dsu.find(4) << "\n";

    LRUCache<std::string,int> cache(2); cache.put("a",1); cache.put("b",2); cache.get("a"); cache.put("c",3);
    auto pa = cache.get("a"), pb = cache.get("b"), pc = cache.get("c");
    std::cout << "LRU get a: " << (pa?std::to_string(*pa):"null")
              << " get b: " << (pb?std::to_string(*pb):"null")
              << " get c: " << (pc?std::to_string(*pc):"null") << "\n";

    auto pos = kmp_search("ababcabcabababd", "ababd");
    print_vec(pos, "KMP search positions: ");

    std::vector<std::vector<int>> adj = {{1,2},{2},{3},{},{} }; // n=5
    print_vec(bfs(5, adj, 0), "BFS order: ");
    print_vec(dfs_iterative(5, adj, 0), "DFS order: ");
    std::vector<std::vector<int>> dag = {{1},{2},{3},{},{} };
    print_vec(topo_sort_kahn(5, dag), "Topo sort: ");

    SegmentTree st({1,2,3,4,5});
    std::cout << "Seg sum [1,4): " << st.range_sum(1,4) << "\n";
    st.update(2,10);
    std::cout << "After update sum [1,4): " << st.range_sum(1,4) << "\n";

    print_vec(sliding_window_max({1,3,-1,-3,5,3,6,7}, 3), "Sliding window max k=3: ");
    std::cout << "Kadane max subarray: " << kadane_max_subarray({-2,1,-3,4,-1,2,1,-5,4}) << "\n";

    auto ps = prefix_sums({2,3,5,7});
    std::cout << "Prefix range sum [1,3): " << range_sum_ps(ps, 1, 3) << "\n";

    return 0;
}
