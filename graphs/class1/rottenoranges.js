let grid=[
    [2, 1, 1],
    [1, 1, 0],
    [0, 1, 2]
];
let queue=[];
let n=grid.length;
let m=grid[0].length;
let visited=Array.from({length:n},()=>Array(m).fill(0));
for(let i=0;i<n;i++){
    for(let j=0;j<m;j++){
        if(grid[i][j]==2){
            queue.push([i,j,0]);
            visited[i][j]=2
        }
        else{
            visited[i][j]=0
        }
    }
}
let max=-Infinity;

while(queue.length!=0){
    let [row,col,time]=queue.shift();  
    max=Math.max(time,max) 
    let delrow=[-1,0,1,0];
    let delcol=[0,-1,0,1];
    for(let i=0;i<4;i++){
        let nrow=row+delrow[i];
        let ncol=col+delcol[i];
        if(nrow>=0 && nrow<=n-1 && ncol>=0 && ncol<=m-1 && grid[nrow][ncol]==1 && visited[nrow][ncol]!=2){
            visited[nrow][ncol]=2;
            queue.push([nrow,ncol,time+1])
        }

    }
}
console.log(max)