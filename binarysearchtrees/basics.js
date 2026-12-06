class Node{
    constructor(data,left,right){
        this.data=data
        this.left=null;
        this.right=null
    }
}
let arr=[9,8,12,5,10,13,3,7,11,2,4,6,8,1];
let root=convertBST(arr);
levelOrder(root)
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
function levelOrder(root){
    let queue=[root];
    let ans=[]
    while(queue.length!=0){
        let size=queue.length;
        let level=[];
        for(let i=0;i<size;i++){
            let curr=queue.shift();
            if(curr.left!=null){
                queue.push(curr.left)
            }
            if(curr.right!=null){
                queue.push(curr.right)
            }
            level.push(curr.data)
        }
        ans.push(level)
    }
    console.log(ans)
}
root=deleteNode(root,5);
levelOrder(root)
function deleteNode(root,target){
    if(root==null){
        return null;
    }
    let dummy=root;
    while(root!=null){
        if(target<=root.data){
            if(root.left!=null && root.left.data==target){
                root.left=helper(root.left);
                break;
            } 
            else{
               root= root.left
            }
        }
        else{
            if(root.right!=null && root.right.data==target){
                root.right=helper(root.right);
                break;
            } 
            else{
               root= root.right
            }
        }
    }
    return dummy;
}
function helper(root){
    if(root.left==null){
        return root.right
    }
    if(root.right==null){
        return root.left
    }
    let rightChild=root.right;
    let LastRight=getLastRight(root.left);
    LastRight.right=rightChild;
    return root.left
}
function getLastRight(root){
    if(root.right==null){
        return root;
    }
    return getLastRight(root.right)
}