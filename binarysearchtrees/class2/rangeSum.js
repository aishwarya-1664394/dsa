class Node{
    constructor(data){
        this.data=data;
        this.left=null;
        this.right=null;
    }
}
let arr=[65,45,67,90,90,90,55,55,55,67];
let root=convertBST(arr);
console.log(root)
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
optimizedRangeSum(root,45,78);

function optimizedRangeSum(root,low,high){
    let sum=0;
    optimizedRange(root,low,high);
    console.log(sum)
    function optimizedRange(root,low,high){
        if(root==null){
            return;
        }
        if(root.data>=low && root.data<=high){
            sum=sum+root.data
        }
        if(root.data<low){

        }
        else{
            optimizedRange(root.left,low,high)
        }
        if(root.data>high){

        }
        else{
            optimizedRange(root.right,low,high)
        }
    }
}
console.log(minAbsoluteDifference(root))
function minAbsoluteDifference(root){
    let prev=null;
    let min=Infinity;
    minAbsDiff(root);
    return min
    function minAbsDiff(root){
        if(root==null){
            return null;
        }
        minAbsDiff(root.left);
        if(prev!=null){
            min=Math.min(min,Math.abs(prev.data-root.data));

        }
        prev=root;
        minAbsDiff(root.right )
    }
}
mode(root)
function mode(root){
    let map=new Map();
    freqCounter(root);
    console.log(map);
    let maxfreq=-Infinity;
    let res
    for(let [key,freq] of map){
        if(freq>maxfreq){
            maxfreq=freq;
            res=new Set();
            res.add(key)
        }
        else if(freq==maxfreq){
            res.add(key)
        }
    }
    console.log(res)
    function freqCounter(root){
        if(root==null){
            return null
        }
        freqCounter(root.left);
        if(map.has(root.data)){
            map.set(root.data,map.get(root.data)+1)
        }
        else{
            map.set(root.data,1)
        }
        freqCounter(root.right)
    }
}
optimizedmode(root)
function optimizedmode(root){
    let currnum=0;
    let maxfreq=0;
    let currfreq=0;
    let res;
    optimized(root);
    console.log(res)
    function optimized(root){
        if(root==null){
            return null;
        }
        optimized(root.left);
        if(root.data==currnum){
            currfreq++;
        }
        else{
            currnum=root.data;
            currfreq=1;

        }
        if(currfreq>maxfreq){
            maxfreq=currfreq;
            res=new Set();
            res.add(root.data)
        }
        if(currfreq==maxfreq){
            res.add(root.data)
        }
        optimized(root.right)

    }
}
