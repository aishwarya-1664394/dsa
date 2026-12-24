let n=6;
let edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 1],
    [4, 5]

];
console.log(detectCycle(n,edges))
function detectCycle(n,edges){
let adjList=Array.from({length:n},()=>[]);
for(let [u,v] of edges){
    adjList[u].push(v);
    
}
let visited=Array(n).fill(0);
let pathVisited=Array(n).fill(0);
for(let i=0;i<n;i++){
    if(visited[i]==0){
        if(isCycledfs(i,pathVisited)==true){
            console.log(pathVisited)
          return true
        }
    }
}
console.log(pathVisited)
return false
function isCycledfs(start,pathVisited){
    visited[start]=1;
    pathVisited[start]=1
    let neighbors=adjList[start];
    for(let i=0;i<neighbors.length;i++){
        if(visited[neighbors[i]]==0){
            if(isCycledfs(neighbors[i],pathVisited)){
                return true
            }
            
        }
        else if(pathVisited[neighbors[i]]==1){
                return true
            }
    }
    pathVisited[start]=0;
    return false


}
}
