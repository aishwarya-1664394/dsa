let board=[["X","X","X","X"],
           ["X","O","O","X"],
           ["X","X","O","X"],
           ["X","O","X","X"]];
let n=board.length;
let m=board[0].length;
let visited=Array.from({length:n},()=>Array(m).fill(0))
for(let i=0;i<n;i++){
    for(let j=0;j<m;j++){
       
        if((i==0 || i==n-1 || j==0 || j==m-1 )&& visited[i][j]==0 && board[i][j]=="O"){
            console.log(i,j)
            bfs([i,j])
        }

    }
}

for(let i=0;i<n;i++){
    for(let j=0;j<m;j++){
        if(visited[i][j]==0 && board[i][j]=="O"){
            board[i][j]="X"
        }
        
    }
}
console.log(board);
function bfs(node){
    
    let queue=[node];
    let [p,q]=node;
    visited[p][q]=1
    while(queue.length!=0){
        let [row,col]=queue.shift();
        let delrow=[-1,0,1,0];
        let delcol=[0,-1,0,1];
        for(let i=0;i<4;i++){
            let nrow=row+delrow[i];
            let ncol=col+delcol[i];
            if(nrow>=0 && nrow<=n-1 && ncol>=0 && ncol<=m-1 && visited[nrow][ncol]==0 && board[nrow][ncol]=="O"){
                visited[nrow][ncol]=1;
                queue.push([nrow,ncol])

            }
        }
       
    }
}
