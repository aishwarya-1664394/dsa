let n=4;
let dependencies=[[0, 1], [1, 2], [2, 3]];
let adj=Array.from({length:n},()=>[]);
let visited=Array(n).fill(0);
let pathVisited=Array(n).fill(0)
for(let [u,v] of dependencies){
    adj[u].push(v)
}
let ans=[];
let stack=[];
let cycle=false
for(let i=0;i<n;i++){
    if(!visited[i]){
        if(dfs(i,stack)==true){
            cycle=true;
            break
        }
    }

}
if(cycle==true){
    console.log([])
}
else{
for(let i=0;i<n;i++){
    ans.push(stack.pop())
}
console.log(ans)
}

function dfs(node,stack){
    visited[node]=1;
    pathVisited[node]=1
    let neighbors=adj[node];
    for(let i=0;i<neighbors.length;i++){
        if(!visited[neighbors[i]]){
            if(dfs(neighbors[i],stack)==true){
                return true
            }
        }
        else if(pathVisited[neighbors[i]]==1){
            return true
        }
    }
    stack.push(node);
    pathVisited[node]=0
    return false
}
