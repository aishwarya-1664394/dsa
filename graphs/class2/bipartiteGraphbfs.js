let edges=[ [0, 1], [0, 2], [0, 3], [2, 1], [3, 2] ]
let v=4;
let color=Array(v).fill(-1);
let adjList=Array.from({length:v},()=>[]);
for(let [u,v] of edges){
    adjList[u].push(v);
    adjList[v].push(u);
}
console.log(bipartitie(adjList))
function bipartitie(adjList){
for(let i=0;i<v;i++){
    if(color[i]==-1){
        if(bfs(i)==false){
            return false
        }
    }
}
return true
function bfs(starting){
    queue=[starting];
    color[starting]=1
    while(queue.length!=0){
        let curr=queue.shift();
        let neighbors=adjList[curr];
        for(let i=0;i<neighbors.length;i++){
            if(color[neighbors[i]]==-1){
                queue.push(neighbors[i]);
                color[neighbors[i]]=1-color[curr];

            }
            else if(color[neighbors[i]]==color[curr]){
                return false
            }
        }
    }
}
}