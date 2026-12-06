
let n=4 //no. of nodes

let graphsmatix=Array.from({length:n}
    ,()=>Array(n).fill(0)
)
let edges=[[0,1],[0,2],[1,3],[2,3]];
//for undirected graphs adjacency matric
for(let [u,v] of edges){
    graphsmatix[u][v]=1;
    graphsmatix[v][u]=1;
}
// fordirected graph
// for(let [u,v] of edges){
//     graphs[u][v]=1
// }
console.log(graphsmatix);
// for undirected graph adjacency list
let graphlist=Array.from({length:n},()=>[]);

for(let [u,v] of edges){
    graphlist[u].push(v);
    graphlist[v].push(u);
}
console.log(graphlist);
// adjacency list for directed graph
// for(let [u,v] of edges){
//     graphlist[u].push(v);
   
// }
