 class Node{
    constructor(data){
        this.data=data;
        this.left=null;
        this.right=null;
    }
 } 
 let arr=[50,48,34,30,49,60,20,47,65,490];
 let root=convertBST(arr);
 console.log(root)
 function convertBST(arr){
    let root=null;
    for(let val of arr){
        root=insert(root,val)
    }
    return root
 }
 function insert(root,value){
    if(root==null){
        return new Node(value)
    }
    if(value<=root.data){
        root.left=insert(root.left,value)
    }
    else{
        root.right=insert(root.right,value)
    }
    return root
 }
 //root=deleteNode(root,50);
 //levelOrder(root);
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
 function deleteNode(root,target){
    if(root==null){
        return null;
    }
    let dummy=root;
    if(root.data==target){
        if(root.right==null){
            return root.left
        }
        else if(root.left==null){
            return root.right
        }
        else{
            let rightchild=root.right;
            let lastright=findLastRight(root.left);
            lastright.right=rightchild;
            return root.left
        }
    }
    while(root!=null){
        if(target<=root.data){
            if(root.left!=null && root.left.data==target){
                root.left=helper(root.left)
            }
            else{
                root=root.left
            }
        }
        else{
            if(root.right!=null && root.right.data==target){
                root.right=helper(root.right)
            }
            else{
                root=root.right
            }
        }
    }
    return dummy
 }
 function helper(root){
    if(root.left==null && root.right==null){
        return null
    }
    else if(root.left==null){
        return root.right
    }
    else if(root.right==null){
        return root.left
    }
    else{
        let rightchild=root.right;
        let leftrightchild=findLastRight(root.left);
        leftrightchild.right=rightchild;
        return root.left
    }
 }
 function findLastRight(root){
    if(root.right==null){
        return root
    }
   return findLastRight(root.right)
 }
 //root.right.left=new Node(23);
 console.log(root)
 console.log(isValidBST(root,-Infinity,Infinity));
 function isValidBST(root,min,max){
    if(root==null){
        return true
    }
    if(root.data<min || root.data>max){
        return false
    }
    let left=isValidBST(root.left,min,root.data);
    let right=isValidBST(root.right,root.data,max);
    return left && right
 }
 console.log(kthSmallest(root,5))
function kthSmallest(root,k){
    let count=0;
   return smallest(root,k)
    function smallest(root,k){
    if(root==null){
        return null;
    }
  let left=  smallest(root.left,k);
  if(left!=null){
    return left
  }
    count++;
    if(count==k){
        console.log(root.data);
        return root.data;
    }

  let right=  smallest(root.right,k);
  if(right!=null){
    return right
  }
}

}
console.log(kthLargest(root,5))
function kthLargest(root,k){
     let count=0;
   return largest(root,k)
    function largest(root,k){
    if(root==null){
        return null;
    }
  let right=  largest(root.right,k);
  if(right!=null){
    return right
  }
    count++;
    if(count==k){
        console.log(root.data);
        return root.data;
    }

  let left=  largest(root.left,k);
  if(left!=null){
    return left
  }
}
}
