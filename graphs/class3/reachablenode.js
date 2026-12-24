
let n = 7;
let edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 4],
    [5, 6]
];
let source = 0;
let visited=Array(n).fill(0);
let adjList=Array.from({length:n},()=>[]);
for(let [u,v] of edges){
    adjList[u].push(v);
    adjList[v].push(u);
}
let visitedNodes=[source];
//bfs(source)

// for(let i=0;i<visited.length;i++){
//     if(visited[i]==1){
//         visitedNodes.push(i)
//     }
// }
console.log(visitedNodes)
function bfs(starting){
   visited[starting]=1;
   let queue=[starting];
   while(queue.length!=0){
    let curr=queue.shift();
    let neighbors=adjList[curr];
    for(let i=0;i<neighbors.length;i++){
        if(visited[neighbors[i]]==0){
            visitedNodes.push(neighbors[i])
            queue.push(neighbors[i]);
            visited[neighbors[i]]=1
        }
    }
   }
}
 n = 7;

 edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 4],
    [3, 5],
    [4, 5],
    [5, 6]
];
n=7
source = 0;
destination = 6;
visited=Array(7).fill(0)
adjList=Array.from({length:n},()=>[]);
for(let [u,v] of edges){
    adjList[u].push(v);
    adjList[v].push(u);
}
console.log(shortestPath(0,6))
function shortestPath(source,dest){
    let queue=[[source,0]];
    visited[source]=1
    while(queue.length!=0){
        let [node,dis]=queue.shift();
        let neighbors=adjList[node];
        for(let i=0;i<neighbors.length;i++){
            if(visited[neighbors[i]]==0){
                queue.push([neighbors[i],dis+1]);
                visited[neighbors[i]]=1;
                if(neighbors[i]==dest){
                    return dis+1
                }
            }
        }
    }
}
console.log(noConnectedComp(6,[
    [0, 1],
    [1, 2],
    [3, 4]
]))
function noConnectedComp(n,edges){
    let adjList=Array.from({length:n},()=>[]);
    let visited=Array(n).fill(0)
for(let [u,v] of edges){
    adjList[u].push(v);
    adjList[v].push(u);
}
let count=0
for(let i=0;i<n;i++){
    if(visited[i]==0){
        count++;
        bfs1(i)
    }

}
return count;
function bfs1(starting){
   visited[starting]=1;
   let queue=[starting];
   while(queue.length!=0){
    let curr=queue.shift();
    let neighbors=adjList[curr];
    for(let i=0;i<neighbors.length;i++){
        if(visited[neighbors[i]]==0){
            visitedNodes.push(neighbors[i])
            queue.push(neighbors[i]);
            visited[neighbors[i]]=1
        }
    }
   }
}
}
