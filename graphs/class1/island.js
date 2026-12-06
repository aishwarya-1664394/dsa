let grid=[
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
let n=grid.length;
let m=grid[0].length;
let count=0;
let max=-Infinity;
let visited=Array.from({length:n},()=>{
   return Array(m).fill(0)
})
for(let i=0;i<n;i++){
    for(let j=0;j<m;j++){
        if(visited[i][j]==0 && grid[i][j]=="1"){
            count++;
            bfs([i,j])
        }
    }
}
console.log(count);
console.log(max)
function bfs(node){
    let queue=[node];
    let [p,q]=node;
    let count2=1
    visited[p][q]=1
    while(queue.length!=0){
        let [row,col]=queue.shift();
        for(let i=-1;i<=1;i++){
           let nrow=row+i;
          // console.log(nrow,col)
           if( nrow>=0 && nrow<=n-1 && visited[nrow][col]==0 && grid[nrow][col]=="1"){
            //console.log(".  ",nrow,col);
            count2++
            queue.push([nrow,col]);
            visited[nrow][col]=1
           }
        }
        for(let j=-1;j<=1;j++){
           let ncol=col+j;
           if( ncol>=0 && ncol<=m-1 && visited[row][ncol]==0 && grid[row][ncol]=="1"){
           count2++;
            queue.push([row,ncol]);
            visited[row][ncol]=1
           }
        }
    }
 max=Math.max(count2,max)


}
// let neighbors=`[[${row+1},${col}],[${row-1},${col}],[${row},${col+1}],[${row},${col-1}]]`;
//        for(let i=0;i<neighbors.length;i++){
//         let [nrow,ncol]=neighbors[i]
//         if(nrow>=0 && nrow<=n-1 && grid[nrow][ncol]==1 && visited[])
//        }