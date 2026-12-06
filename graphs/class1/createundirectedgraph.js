let n=5;
let edges=[[0,1],[0,2],[1,3],[3,4]];
let adjList=createGraph(n,edges)
function createGraph(n,edges){
    let adjList=Array.from({length:n},()=>[]);
    for(let [u,v] of edges){
        adjList[u].push(v);
        adjList[v].push(u);
    }
    return adjList
}
console.log(degreeNode(adjList,n))
function degreeNode(adjList,n){
    let degree=Array(n).fill(0);
    for(let i=0;i<n;i++){
        degree[i]=adjList[i].length
    }
    return degree
}
console.log(countEdges(adjList,n))
function countEdges(adjList,n){
    let edges=0
    for(let i=0;i<adjList.length;i++){
        edges=edges+adjList[i].length
    }
    return Math.floor(edges/2)
}
console.log(validPath(6,[[0,1],[0,2],[1,3],[4,5]],0,5))
function validPath(n,edges,source,dest){
    let adjList=Array.from({length:n},()=>[]);
    if(source==dest){
        return true
    }
    for(let [u,v] of edges){
        adjList[u].push(v);
        adjList[v].push(u)
    }
    let queue=[source];
    let visited=Array(n).fill(0);
    visited[source]=1
    while(queue.length!=0){
        let curr=queue.shift();
        let neighbors=adjList[curr];
       for(let i=0;i<neighbors.length;i++){
           if(visited[neighbors[i]]!=1){
            queue.push(neighbors[i]);
            visited[neighbors[i]]=1
           }
           if(neighbors[i]==dest){
            return true
           }
        }
    }
    return false
}
edges=[[0,1],[0,2],[1,3],[4,5],[6,7]];
let bfsarr=bfsOfGraph(8,edges);
console.log(bfsarr)
function bfsOfGraph(n,edges){
    console.log(". ",edges)
    let arr=[];
    let visited=Array(n).fill(0);
    let adjList=Array.from({length:n},()=>[]);
    for(let i=0;i<edges.length;i++){
      let [u,v]=edges[i]
        adjList[u].push(v);
        adjList[v].push(u);
    }
    let i=0
    while(i<n){
        if(visited[i]!=1){
            bfs(i)
        }
        i++;
    }
    return arr;
    function bfs(starting){
        visited[starting]=1;
        let queue=[starting];
        arr.push(starting)
        while(queue.length!=0){
            let curr=queue.shift()
            let neighbors=adjList[curr];
            for(let i=0;i<neighbors.length;i++){
                if(visited[neighbors[i]]!=1){
                    arr.push(neighbors[i])
                    queue.push(neighbors[i]);
                    visited[neighbors[i]]=1
                }
            }
        }
    }
}
findCircleNum([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
])
function findCircleNum(isConnected){
    let visited=Array(isConnected.length).fill(0);
    let count=0;
    let n=isConnected.length;
    for(let i=0;i<n;i++){
        if(visited[i]==0){
            count++;
            queue=[i];
            while(queue.length!=0){
                let curr=queue.shift();
                for(let j=0;j<n;j++){
                    if(isConnected[curr][j]==1 && visited[j]==0 &&i!=j){
                        queue.push(j);
                        visited[j]=1
                    }
                }
            }
        }
    }
    console.log(count)
}
