let image=[
    [1, 1, 1],
    [1, 1, 0],
    [1, 0, 1]];
let sr=1;
let sc=1;
let color=2;
let colorchange=2;
let original=image[sr][sc];
let n=image.length;
let m=image[0].length;
let visited=Array.from({length:n},()=>Array(m).fill(0));
bfs([sr,sc])
console.log(image)
function bfs(node){
    let queue=[node];
    console.log(node)
    let [p,q]=node;
    visited[p][q]=1;
    while(queue.length!=0){
       
        let [row,col]=queue.shift();
        image[row][col]=colorchange
       for(let i=-1;i<=1;i++){
           let nrow=row+i;
          // console.log(nrow,col)
           if( nrow>=0 && nrow<=n-1 && visited[nrow][col]==0 && image[nrow][col]==original){
            //console.log(".  ",nrow,col);
            
            queue.push([nrow,col]);
            visited[nrow][col]=1
           }
        }
        for(let j=-1;j<=1;j++){
           let ncol=col+j;
           if( ncol>=0 && ncol<=m-1 && visited[row][ncol]==0 && image[row][ncol]==original){
          
            queue.push([row,ncol]);
            visited[row][ncol]=1
           }
        }
        image[row][col]=colorchange
       
}
}