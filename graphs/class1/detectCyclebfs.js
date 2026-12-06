let n=12;
let edges=[[6,1],[6,7],[8,7],[1,2],[7,9],[2,3],[9,10],[10,11],[11,5],[4,5],[4,3]];
let adjList=Array.from({length:n},()=>[]);
for(let [u,v] of edges){
    adjList[u].push(v);
    adjList[v].push(u);
}
let visited=Array(n).fill(0);
console.log(detectCycle(adjList,6))
function detectCycle(adjList,starting){
let queue=[[starting,-1]];
visited[starting]=1
while(queue.length!=0){
    let [node,parent]=queue.shift();
    let neighbors=adjList[node]
    for(let i=0;i<adjList[node].length;i++){
        if(visited[neighbors[i]]==0){
              queue.push([neighbors[i],node]);
              visited[neighbors[i]]=1
        }
        else if(parent!=neighbors[i]){
            return true
        }
    }

}
return false;
}