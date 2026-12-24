let n=6;
let edges=[
    [5, 0],
    [5, 2],
    [4, 0],
    [4, 1],
    [2, 3],
    [3, 1]
];
let adjList=Array.from({length:n},()=>[]);
for(let [u,v] of edges){
    adjList[u].push(v)
}
topoSort(n,adjList)
function topoSort(n,adjList){
    let stack=[];
    let topo=[];
    let visited=Array(n).fill(0);
    for(let i=0;i<n;i++){
        if(visited[i]==0){
            dfs(i)
        }
    }
    console.log(stack)


    function dfs(node){
        visited[node]=1;
        let neighbors=adjList[node];
        for(let i=0;i<neighbors.length;i++){
            if(visited[neighbors[i]]==0){
                dfs(neighbors[i])
            }
        }
        stack.push(node)
    }
}
