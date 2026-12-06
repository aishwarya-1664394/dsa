class Node{
    constructor(data){
        this.data=data;
        this.left=null;
        this.right=null;
    }
}
let arr=[45,67,23,12,34,56,65,99,4,30,33];
let root=convertBST(arr);
//console.log(root)
function convertBST(arr){
    let root=null;
    for(let val of arr){
        root=insert(root,val)
    }
    return root
}
function insert(root,val){
    if(root==null){
        return new Node(val)
    }
    if(val<=root.data){
        root.left=insert(root.left,val)
    }
    else{
        root.right=insert(root.right,val)
    }
    return root
}
root=greaterSum(root);
levelOrder(root)
function greaterSum(root){
    let sum=0;
    inorder(root);
   return root
    function inorder(root){
        if(root==null){
            return null
        }
        inorder(root.right);
        sum+=root.data;
        root.data=sum;
        inorder(root.left);
    }
}
function levelOrder(root){
    let queue=[root];
    let ans=[]
    while(queue.length!=0){
        let size=queue.length;
        let level=[]
        for(let i=0;i<size;i++){
            let curr=queue.shift();
            if(curr.left!=null){
                queue.push(curr.left);
            }
            if(curr.right!=null){
                queue.push(curr.right);
            }
            level.push(curr.data)
        }
        ans.push(level)
    }
    console.log(ans);
}
let arr1=[1,2,3,4,5,6,7,8];

let root1=balancedBinarySearchTree(arr1,0,7);
levelOrder(root1)
function balancedBinarySearchTree(arr,low,high){
    if(low>high){
        return;
    }
    let middle=low+Math.floor((high-low)/2);
    let root=new Node(arr[middle]);
    root.left=balancedBinarySearchTree(arr,low,middle-1);
    root.right=balancedBinarySearchTree(arr,middle+1,high);
    return root
    
}