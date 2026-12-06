let edges= [ [0, 1], [0, 3], [1, 2], [2, 3] ]
let n=4;
let color=Array(n).fill(-1);
let adjList=Array.from({length:n},()=>[]);
for(let [u,v] of edges){
    adjList[u].push(v);
    adjList[v].push(u);
}
console.log(bipartitie(adjList))
function bipartitie(adjList) {
    for(let i=0;i<n;i++){
        if(color[i]==-1){
            if(dfs(i,1)==false){
                return false
            }
        }
    }
    return true;
    function dfs(starting,acolor){
        color[starting]=acolor;
        let neighbors=adjList[starting];
        for(let i=0;i<neighbors.length;i++){
            if(color[neighbors[i]]==-1){
                dfs(neighbors[i],1-acolor)
            }
            else if(color[neighbors[i]]==color[starting]){
                return false
            }
        }
    }
    
}