class Node{
    constructor(data){
        this.data=data;
        this.left=null;
        this.right=null;
    }
}
let arr=[50,48,90,60,30,20,47,65,43];
let root=convertBST(arr);
levelOrder(root)
function convertBST(arr){
    let root=null;
    for(let i=0;i<arr.length;i++){
        root=insert(root,arr[i])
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
console.log(searchBST(root,99))


function searchBST(root, val) {
    if(root==null){
        return null
    }
    if(root.data==val){
        return true
    }
    let left;
    let right;
    if(val<=root.data){
        if(root.left!=null){
             left=searchBST(root.left,val)
                if(left){
                    return left
                }
               
            
        }
    }
    else{
        if(root.right!=null){
             right=searchBST(root.right,val)
                if(right){
                    return right
                }

            
        }
    }
    return false
};
console.log(minimuminBST(root))
function minimuminBST(root){
    if(root.left==null){
        return root.data
    }
    let left=minimuminBST(root.left);
    return left
}
console.log(maximuminBST(root))
function maximuminBST(root){
    if(root.right==null){
        return root.data
    }
    let right=maximuminBST(root.right);
    return right
}
floorinBST(root,50)
function floorinBST(root,target){
    let floor;
    floor1(root,target);
    console.log(floor)
    function floor1(root,target){
        if(root==null){
            return floor;
        }
        if(root.data==target){
           floor=root.data
            return root.data
        }
        if(root.data<target){
            floor=root.data
             return floor1(root.right,target)
        }
        else{
           return floor1(root.left,target)
        }
    }
}
ceilInBST(root,62)
function ceilInBST(root,target){
    let ceil;
    ceil1(root,target);
    console.log(ceil)
    function ceil1(root,target){
        if(root==null){
            return ceil;
        }
        if(root.data==target){
            ceil=root.data
            return ceil;
        }
        if(root.data>target){
            ceil=root.data;
            return ceil1(root.left,target)
        }
        else{
            return ceil1(root.right,target)
        }
    }
}

