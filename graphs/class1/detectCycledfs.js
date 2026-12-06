let n=12;
let edges=[[6,1],[6,7],[8,7],[1,2],[7,9],[2,3],[9,10],[10,11],[11,5],[4,5],[4,3]];
let adjList=Array.from({length:n},()=>[]);
for(let [u,v] of edges){
    adjList[u].push(v);
    adjList[v].push(u);
}
let visited=Array(n).fill(0);
console.log(detectCycledfs(6,adjList));
function detectCycledfs(starting,adjList,parent){
    visited[starting]=1;
    let neighbors=adjList[starting];
    for(let i=0;i<neighbors.length;i++){
        if(visited[neighbors[i]]==0){
           let val= detectCycledfs(neighbors[i],adjList,starting);
           if(val==true){
            return true
           }
        }
        else if(neighbors[i]!=parent){
            return true
        }
    }
    return false
}