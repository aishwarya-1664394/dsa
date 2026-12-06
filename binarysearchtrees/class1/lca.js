class Node{
    constructor(data){
        this.data=data;
        this.left=null;
        this.right=null;
    }
}
let arr=[90,67,89,99,34,63,95,150];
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
        root.right=insert(root.right,val);
    }
    return root
}
console.log(serachBST(root,51))
function serachBST(root,target){
    if(root==null){
        return false;
    }
    if(target==root.data){
        return true
    }
    if(target<=root.data){
        return serachBST(root.left,target)
    }
    else{
        return serachBST(root.right,target)
    }
}
console.log(lowestCommonAncestor(root,34,63))
function lowestCommonAncestor(root,p,q){
    if(serachBST(root,p)==true && serachBST(root,q)==true){
        return lca(root,p,q)
    function lca(root,p,q){
    if(root==null){
        return null
    }
    if(p<=root.data && q<=root.data){
       return lca(root.left,p,q)
    }
    else if(p>root.data && q>root.data){
       return lca(root.right,p,q)
    }
    else{
       
        return root
    }
}
}
else{
    return null
}
}
inorderSuccessor(root,150)
function inorderSuccessor(root,target){
    let successor=-1;
    while(root!=null){
        if(root.data>target){
            successor=root.data;
            root=root.left
        }
        else{
            root=root.right
        }
    }
    if(successor!=-1){
    console.log(successor)
    }
    else{
        console.log("successor not present")
    }
}
console.log(twoSum(root,97))
function twoSum(root,target){
    let set=new Set();
    return dfs(root,target)
    function dfs(root,target){
        if(root==null){
            return false
        }
        let need=target-root.data;
        if(set.has(need)){
            return true
        }
       else{
        set.add(root.data)
       }
        let left=dfs(root.left,target);
        if(left==true){
            return true
        }
        let right=dfs(root.right,target);
        if(right==true){
            return true
        }
        return false

    }
}