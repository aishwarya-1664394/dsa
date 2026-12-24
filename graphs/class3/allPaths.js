let adjList=[
    [1, 2],
    [3, 4],
    [4, 5],
    [6],
    [3, 6],
    [6],
    []
];
allPath(0,6)
function allPath(start,end){
    let res=[];
    dfs(start,end,[start]);
    console.log(res)
    function dfs(start,end,path){
        if(start==end){
            res.push([...path]);
            return;
        }
        let neighbors=adjList[start];
        for(let i=0;i<neighbors.length;i++){
            path.push(neighbors[i]);
            dfs(neighbors[i],end,path);
            path.pop()
        }
    }
}