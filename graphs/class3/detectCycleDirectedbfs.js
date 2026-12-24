let V = 5;

let edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 1],
    [3, 4]
];
let adjList=Array.from({length:V},()=>[]);
let indegree=Array(V).fill(0);
for(let [u,v] of edges){
    adjList[u].push(v);
    indegree[v]++;
}
let queue=[];
for(let i=0;i<V;i++){
    if(indegree[i]==0){
        queue.push(i)
    }
}
let topo=[]
while(queue.length!=0){
    let curr=queue.shift();
    topo.push(curr);
    let neighbors=adjList[curr];
    for(let i=0;i<neighbors.length;i++){
        indegree[neighbors[i]]--;;
        if(indegree[neighbors[i]]==0){
            queue.push(neighbors[i])
        }
    }
}
if(topo.length<V){
    console.log("true")
}
else{
    console.log("false")
}