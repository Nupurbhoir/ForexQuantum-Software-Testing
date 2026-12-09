#pragma once
#include <vector>
#include <stdexcept>
#include <limits>
#include <numeric>
#include <cmath>
#include <tuple>
#include <queue>
#include <functional>
#include <algorithm>
#include <random>
#include <list>
#include <unordered_map>
#include <string>
#include <deque>
#include <utility>

namespace dsa {

// ---------- SMA ----------
inline std::vector<double> sma(const std::vector<double>& data, int period) {
    if (period <= 0) throw std::invalid_argument("period must be > 0");
    std::vector<double> out; out.reserve(data.size());
    double s = 0.0;
    for (size_t i = 0; i < data.size(); ++i) {
        s += data[i];
        if (i >= static_cast<size_t>(period)) s -= data[i - period];
        out.push_back(i + 1 >= static_cast<size_t>(period) ? s / period : std::numeric_limits<double>::quiet_NaN());
    }
    return out;
}

// ---------- EMA ----------
inline std::vector<double> ema(const std::vector<double>& data, int period) {
    if (period <= 0) throw std::invalid_argument("period must be > 0");
    if (data.empty()) return {};
    double k = 2.0 / (period + 1.0);
    std::vector<double> out; out.reserve(data.size());
    out.push_back(data[0]);
    for (size_t i = 1; i < data.size(); ++i) {
        double prev = out.back();
        out.push_back((data[i] - prev) * k + prev);
    }
    return out;
}

// ---------- Linear Regression next-point ----------
inline double linear_regression_predict_next(const std::vector<double>& data, int periods = 1) {
    size_t n = data.size();
    if (n == 0) throw std::invalid_argument("data must be non-empty");
    double sumx = n * (n - 1) / 2.0;
    double sumxx = (n - 1) * n * (2.0 * n - 1) / 6.0;
    double sumy = std::accumulate(data.begin(), data.end(), 0.0);
    double sumxy = 0.0; for (size_t i = 0; i < n; ++i) sumxy += i * data[i];
    double denom = n * sumxx - sumx * sumx; if (std::fabs(denom) < 1e-12) denom = 1e-12;
    double slope = (n * sumxy - sumx * sumy) / denom;
    double intercept = (sumy - slope * sumx) / n;
    return slope * (n + periods - 1) + intercept;
}

// ---------- Binary Search ----------
template <class T, class Cmp = std::less<T>>
inline int binary_search(const std::vector<T>& a, const T& key, Cmp cmp = Cmp{}) {
    int lo = 0, hi = static_cast<int>(a.size()) - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (!cmp(a[mid], key) && !cmp(key, a[mid])) return mid; // equal
        if (cmp(a[mid], key)) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}

// ---------- Dijkstra ----------
struct Edge { int to; double w; };
inline std::vector<double> dijkstra(int n, const std::vector<std::tuple<int,int,double>>& edges, int src) {
    std::vector<std::vector<Edge>> adj(n);
    for (auto& e : edges) {
        int u, v; double w; std::tie(u,v,w) = e; adj[u].push_back({v,w});
    }
    const double INF = std::numeric_limits<double>::infinity();
    std::vector<double> dist(n, INF); dist[src] = 0.0;
    using P = std::pair<double,int>;
    std::priority_queue<P, std::vector<P>, std::greater<P>> pq; pq.push({0.0, src});
    while (!pq.empty()) {
        auto [d,u] = pq.top(); pq.pop();
        if (d != dist[u]) continue;
        for (auto &e : adj[u]) {
            double nd = d + e.w;
            if (nd < dist[e.to]) { dist[e.to] = nd; pq.push({nd, e.to}); }
        }
    }
    return dist;
}

// ---------- Hybrid Prediction ----------
struct HybridPrediction { double predicted, sma_last, ema_last, slope_only_next; };
inline HybridPrediction hybrid_predict(const std::vector<double>& values, int period = 7) {
    if (values.size() < static_cast<size_t>(std::max(2, period)))
        throw std::invalid_argument("not enough data for hybrid prediction");
    auto s = sma(values, period);
    auto e = ema(values, period);
    double lr_next = linear_regression_predict_next(values);
    double last_s = s.back();
    double last_e = e.back();
    double predicted = lr_next * 0.4 + last_s * 0.3 + last_e * 0.3;
    return {predicted, last_s, last_e, lr_next};
}

// ---------------- Sorting ----------------
inline std::vector<int> merge_sort(const std::vector<int>& a) {
    if (a.size() <= 1) return a;
    size_t mid = a.size()/2;
    auto left = merge_sort(std::vector<int>(a.begin(), a.begin()+mid));
    auto right = merge_sort(std::vector<int>(a.begin()+mid, a.end()));
    std::vector<int> out; out.reserve(a.size());
    size_t i=0,j=0; while (i<left.size() && j<right.size()) {
        if (left[i] <= right[j]) out.push_back(left[i++]); else out.push_back(right[j++]);
    }
    while (i<left.size()) out.push_back(left[i++]);
    while (j<right.size()) out.push_back(right[j++]);
    return out;
}

inline void _qs(std::vector<int>& a, int lo, int hi) {
    while (lo < hi) {
        int i = lo, j = hi;
        int pivot = a[(lo+hi)/2];
        while (i <= j) {
            while (a[i] < pivot) ++i;
            while (a[j] > pivot) --j;
            if (i <= j) { std::swap(a[i], a[j]); ++i; --j; }
        }
        if (j - lo < hi - i) { if (lo < j) _qs(a, lo, j); lo = i; }
        else { if (i < hi) _qs(a, i, hi); hi = j; }
    }
}
inline std::vector<int> quick_sort(const std::vector<int>& a) { auto b = a; if (!b.empty()) _qs(b, 0, (int)b.size()-1); return b; }

// ---------------- Selection ----------------
inline int quickselect(std::vector<int> a, int k) {
    if (k < 0 || k >= (int)a.size()) throw std::out_of_range("k out of range");
    int lo = 0, hi = (int)a.size()-1;
    std::mt19937 rng(std::random_device{}());
    while (true) {
        int pivot = a[std::uniform_int_distribution<int>(lo, hi)(rng)];
        int i = lo, j = hi;
        while (i <= j) {
            while (a[i] < pivot) ++i;
            while (a[j] > pivot) --j;
            if (i <= j) { std::swap(a[i], a[j]); ++i; --j; }
        }
        if (k <= j) hi = j; else if (k >= i) lo = i; else return a[k];
    }
}

// ---------------- DSU ----------------
struct DSU {
    std::vector<int> p, r;
    explicit DSU(int n): p(n), r(n,0) { std::iota(p.begin(), p.end(), 0); }
    int find(int x){ while(p[x]!=x){ p[x]=p[p[x]]; x=p[x]; } return x; }
    bool unite(int a, int b){ int ra=find(a), rb=find(b); if(ra==rb) return false; if(r[ra]<r[rb]) p[ra]=rb; else if(r[ra]>r[rb]) p[rb]=ra; else {p[rb]=ra; r[ra]++;} return true; }
};

// ---------------- LRU Cache ----------------
template <class K, class V>
struct LRUCache {
    size_t cap; std::list<std::pair<K,V>> lst; std::unordered_map<K, typename std::list<std::pair<K,V>>::iterator> mp;
    explicit LRUCache(size_t capacity): cap(capacity) { if (cap==0) throw std::invalid_argument("capacity must be positive"); }
    V* get(const K& k){ auto it=mp.find(k); if(it==mp.end()) return nullptr; lst.splice(lst.begin(), lst, it->second); return &it->second->second; }
    void put(const K& k, const V& v){ auto it=mp.find(k); if(it!=mp.end()){ it->second->second=v; lst.splice(lst.begin(), lst, it->second); return; } lst.emplace_front(k,v); mp[k]=lst.begin(); if(lst.size()>cap){ auto bk=lst.back().first; mp.erase(bk); lst.pop_back(); } }
};

// ---------------- KMP ----------------
inline std::vector<int> kmp_prefix(const std::string& p){ std::vector<int> pi(p.size()); int j=0; for(size_t i=1;i<p.size();++i){ while(j && p[i]!=p[j]) j=pi[j-1]; if(p[i]==p[j]) ++j; pi[i]=j; } return pi; }
inline std::vector<int> kmp_search(const std::string& text, const std::string& pattern){ if(pattern.empty()){ std::vector<int> all(text.size()+1); std::iota(all.begin(), all.end(), 0); return all; } auto pi=kmp_prefix(pattern); std::vector<int> res; int j=0; for(size_t i=0;i<text.size();++i){ while(j && text[i]!=pattern[j]) j=pi[j-1]; if(text[i]==pattern[j]){ ++j; if(j==(int)pattern.size()){ res.push_back((int)i-j+1); j=pi[j-1]; } } } return res; }

// ---------------- Graph: BFS/DFS/Topo ----------------
inline std::vector<int> bfs(int n, const std::vector<std::vector<int>>& adj, int src){ std::vector<char> vis(n); std::vector<int> order; order.reserve(n); std::queue<int> q; q.push(src); vis[src]=1; while(!q.empty()){ int u=q.front(); q.pop(); order.push_back(u); for(int v: adj[u]) if(!vis[v]){ vis[v]=1; q.push(v);} } return order; }
inline std::vector<int> dfs_iterative(int n, const std::vector<std::vector<int>>& adj, int src){ std::vector<char> vis(n); std::vector<int> order; order.reserve(n); std::vector<int> st={src}; while(!st.empty()){ int u=st.back(); st.pop_back(); if(vis[u]) continue; vis[u]=1; order.push_back(u); for(auto it=adj[u].rbegin(); it!=adj[u].rend(); ++it) if(!vis[*it]) st.push_back(*it); } return order; }
inline std::vector<int> topo_sort_kahn(int n, const std::vector<std::vector<int>>& adj){ std::vector<int> indeg(n); for(int u=0;u<n;++u) for(int v:adj[u]) ++indeg[v]; std::queue<int> q; for(int i=0;i<n;++i) if(indeg[i]==0) q.push(i); std::vector<int> out; out.reserve(n); while(!q.empty()){ int u=q.front(); q.pop(); out.push_back(u); for(int v:adj[u]) if(--indeg[v]==0) q.push(v); } if((int)out.size()!=n) throw std::runtime_error("graph has a cycle"); return out; }

// ---------------- Segment Tree (sum) ----------------
struct SegmentTree {
    int n; std::vector<long long> t;
    explicit SegmentTree(const std::vector<int>& arr){ n=1; while(n<(int)arr.size()) n<<=1; t.assign(2*n,0); for(size_t i=0;i<arr.size();++i) t[n+i]=arr[i]; for(int i=n-1;i>0;--i) t[i]=t[i<<1]+t[i<<1|1]; }
    void update(int idx, int val){ int i=n+idx; t[i]=val; for(i>>=1; i; i>>=1) t[i]=t[i<<1]+t[i<<1|1]; }
    long long range_sum(int l, int r){ long long res=0; for(l+=n, r+=n; l<r; l>>=1, r>>=1){ if(l&1) res+=t[l++]; if(r&1) res+=t[--r]; } return res; }
};

// ---------------- Sliding Window Max ----------------
inline std::vector<int> sliding_window_max(const std::vector<int>& a, int k){ if(k<=0) throw std::invalid_argument("k must be > 0"); std::deque<int> dq; std::vector<int> out; out.reserve(a.size()>= (size_t)k? a.size()-k+1:0); for(int i=0;i<(int)a.size();++i){ while(!dq.empty() && dq.front() <= i-k) dq.pop_front(); while(!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back(); dq.push_back(i); if(i>=k-1) out.push_back(a[dq.front()]); } return out; }

// ---------------- Kadane ----------------
inline int kadane_max_subarray(const std::vector<int>& a){ int best=a[0], cur=a[0]; for(size_t i=1;i<a.size();++i){ cur=std::max(a[i], cur+a[i]); best=std::max(best, cur);} return best; }

// ---------------- Prefix sums ----------------
inline std::vector<long long> prefix_sums(const std::vector<int>& a){ std::vector<long long> ps(a.size()+1,0); for(size_t i=0;i<a.size();++i) ps[i+1]=ps[i]+a[i]; return ps; }
inline long long range_sum_ps(const std::vector<long long>& ps, int l, int r){ return ps[r]-ps[l]; }

inline std::vector<std::vector<long long>> prefix_sums_2d(const std::vector<std::vector<int>>& mat){ if(mat.empty()) return {{0}}; int m=mat.size(), n=mat[0].size(); std::vector<std::vector<long long>> ps(m+1, std::vector<long long>(n+1)); for(int i=1;i<=m;++i){ long long row_sum=0; for(int j=1;j<=n;++j){ row_sum+=mat[i-1][j-1]; ps[i][j]=ps[i-1][j]+row_sum; } } return ps; }
inline long long range_sum_2d(const std::vector<std::vector<long long>>& ps, int r1,int c1,int r2,int c2){ return ps[r2][c2]-ps[r1][c2]-ps[r2][c1]+ps[r1][c1]; }

} // namespace dsa
