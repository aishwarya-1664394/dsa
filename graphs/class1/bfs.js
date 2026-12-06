
// starting from 1 1-8 nodes means arr of size 9 index 0to8
let n=10;
let edges=[[1,2],[2,5],[2,6],[1,3],[3,4],[3,7],[7,8],[4,8]];
let graph=Array.from({length:n},()=>[]);

for(let [u,v] of edges){
    graph[u].push(v);
    graph[v].push(u);
}
console.log(graph)
queue=[1];
let visited=Array(n).fill(0)
while(queue.length!=0){
    let curr=queue.shift();
    
    let neighbors=graph[curr]
    for(let i=0;i<neighbors.length;i++){
             if(visited[neighbors[i]]!=1){
                queue.push(neighbors[i]);
                visited[curr]=1;         
             }
    }
   // console.log(curr)
}
console.log("**********")
tarversaldfs(n,3,graph)
function tarversaldfs(n,starting,graphs){
    let arr=[];
    let visited=Array(n).fill(0);
    dfs(starting,graphs);
    console.log(arr)
    function dfs(starting,graphs){
     visited[starting]=1;
     arr.push(starting);
     for(let i=0;i<graphs[starting].length;i++){
        let temp=graphs[starting]
        if(visited[graphs[starting][i]]!=1){
            dfs(graph[starting][i],graph)
        }
     }
    }
}