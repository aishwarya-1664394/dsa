class MinHeap {
    constructor() {
        this.heap = [];
    }

    size() {
        return this.heap.length;
    }

    compare(a, b) {
        if (a[0] !== b[0]) {
            return a[0] - b[0];
        }
        return a[1] - b[1];
    }

    // Insert [distance, node]
    insert(value) {
        this.heap.push(value);

        let i = this.heap.length - 1;

        // Heapify up
        while (i > 0) {
            let parent = Math.floor((i - 1) / 2);

            if (this.compare(this.heap[i], this.heap[parent]) >= 0) {
                break;
            }

            [this.heap[i], this.heap[parent]] =
            [this.heap[parent], this.heap[i]];

            i = parent;
        }
    }

    // Remove and return minimum pair
    extractMin() {
        if (this.heap.length === 0) return null;

        let min = this.heap[0];
        let last = this.heap.pop();

        if (this.heap.length > 0) {
            this.heap[0] = last;

            let i = 0;
            let n = this.heap.length;

            // Heapify down
            while (true) {
                let left = 2 * i + 1;
                let right = 2 * i + 2;
                let smallest = i;

                if (
                    left < n &&
                    this.compare(this.heap[left], this.heap[smallest]) < 0
                ) {
                    smallest = left;
                }

                if (
                    right < n &&
                    this.compare(this.heap[right], this.heap[smallest]) < 0
                ) {
                    smallest = right;
                }

                if (smallest === i) break;

                [this.heap[i], this.heap[smallest]] =
                [this.heap[smallest], this.heap[i]];

                i = smallest;
            }
        }

        return min;
    }
}
let adj = [[[1, 1], [2, 6]], [[0, 1], [2, 3]], [[0, 6], [1, 3]]];
let n=adj.length;
let src = 2;
let pq=new MinHeap();
let dist=Array(n).fill(Infinity);
dist[src]=0
pq.insert([0,src]);
while(pq.size()!=0){
    let [dis,curr]=pq.extractMin();
    let neighbors=adj[curr];
   for(let i=0;i<neighbors.length;i++){
    let [v,wt]=neighbors[i];
    if(dis+wt<dist[v]){
        dist[v]=dis+wt;
        pq.insert([dis+wt,v])
    }
   }
}
console.log(dist)
