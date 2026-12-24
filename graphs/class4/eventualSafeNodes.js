let graph=[
    [1,2,3,4],[1,2],[3,4],[0,4],[]
];
let n=graph.length;
let visited=Array(n).fill(0);
let pathVisited=Array(n).fill(0);
for(let i=0;i<n;i++){
    if(visited[i]==0){
        if(dfs(i)==true){
            
        }
    }
}
let safe=[]
console.log(pathVisited);
for(let i=0;i<pathVisited.length;i++){
    if(pathVisited[i]==0){
        safe.push(i)
    }
}
console.log(safe)
function dfs(starting){
    visited[starting]=1;
    pathVisited[starting]=1;
    let neighbors=graph[starting];
    for(let i=0;i<neighbors.length;i++){
        if(visited[neighbors[i]]==0){
            if(dfs(neighbors[i])==true){
            return true
            }
        
        }
       else if(pathVisited[neighbors[i]]==1){
        return true
       }
    }
    pathVisited[starting]=0
    return false;

}