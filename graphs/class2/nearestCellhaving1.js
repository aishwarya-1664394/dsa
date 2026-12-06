let grid= [ [0, 1, 1, 0], [1, 1, 0, 0], [0, 0, 1, 1] ];
let queue=[];
     let n=grid.length;
     let m=grid[0].length;
     let visited=Array.from({length:n},()=>Array(m).fill(0));
     let dist=Array.from({length:n},()=>Array(m).fill(0));
     for(let i=0;i<n;i++){
        for(let j=0;j<m;j++){
            if(visited[i][j]==0 && grid[i][j]==1){
                queue.push([i,j,0]);
                visited[i][j]=1;
                dist[i][j]=0

            }
        }
     }
     console.log(queue)
     let delRow=[-1,0,1,0];
     let delCol=[0,-1,0,1];
     while(queue.length!=0){
        let [row,col,d]=queue.shift();
        for(let i=0;i<4;i++){
            let nrow=row+delRow[i];
            let ncol=col+delCol[i];
            if(nrow>=0 && nrow<=n-1 && ncol>=0 && ncol<=m-1 && visited[nrow][ncol]==0){
                queue.push([nrow,ncol,d+1]);
                visited[nrow][ncol]=1;
                dist[nrow][ncol]=d+1;
            }
        }

     }
console.log(dist)