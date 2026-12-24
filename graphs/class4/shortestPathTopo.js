let edges=[[0,1,2], [0,4,1], [4,5,4], [4,2,2], [1,2,3], [2,3,6], [5,3,1]];
let V = 6;
let stack=[];
let visited=Array(V).fill(0);
let dis=Array(V).fill(Infinity)
let adj=Array.from({length:V},()=>[]);
for(let [u,v,w] of edges){
    adj[u].push([v,w])
}
for(let i=0;i<V;i++){
    if(!visited[i]){
        dfs(i)
    }
}
dis[2]=0;
while(stack.length!=0){
    let curr=stack.pop();
    let neighbors=adj[curr];
    for(let i=0;i<neighbors.length;i++){
        let n=neighbors[i][0];
        let wt=neighbors[i][1];
        if(dis[curr]+wt<dis[n]){
            dis[n]=dis[curr]+wt
        }
    }
}
console.log(dis)
function dfs(start){
    visited[start]=1;
    let neighbors=adj[start];
    for(let j=0;j<neighbors.length;j++){
        if(!visited[neighbors[j][0]]){
            dfs(neighbors[j][0])
        }
    }
    stack.push(start)
}
