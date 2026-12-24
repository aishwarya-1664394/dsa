
let arr=[8,7,9,10,11,12,14,13,5]
heap=convertToMinheap(arr)
function convertToMinheap(arr){
    let heap=[];
    for(let i=0;i<arr.length;i++){
        insertMin(arr[i],heap)
    }
    return heap
}
function insertMin(val,heap){
    heap.push(val);
    let i=heap.length-1;
   
    while(i>0){
         let parentIndex=Math.floor((i-1)/2)
        if(val<heap[parentIndex]){
            [heap[i],heap[parentIndex]]=[heap[parentIndex],heap[i]]
        }
        else{
            break;
        }
        i=parentIndex;
    }

}
// console.log(extractMin(heap));
// console.log(getMin(heap))
function extractMin(heap){
    let min=heap[0];
    heap[0]=heap[heap.length-1];
    heap.pop();
    let i=0
    while(i<heap.length){
        let  parent=heap[i]
        let child1=2*i+1;
        let child2=2*i+2;
        let smallest=i
        if(child1<heap.length && heap[child1]<heap[smallest]){
           smallest=child1
        }
         if(child2<heap.length && heap[child2]<heap[smallest]){
           smallest=child2
        }
        if(smallest==i){
            break;
        }
        [heap[smallest],heap[i]]=[heap[i],heap[smallest]]
        
    }
    //console.log(heap);
    return min
}
function getMin(heap){
 return heap[0]
}
let unsorted_arr=[8, 4, 6, 2, 9, 1];
let heap_arr=convertToMinheap(unsorted_arr);
let sorted_arr=sort(heap_arr);
console.log(sorted_arr)
function sort(heap_arr){
    let sorted_arr=[];
    let n=heap_arr.length
    for(let i=0;i<n;i++){
        let min=extractMin(heap_arr);
        sorted_arr.push(min)
    }
    return sorted_arr
}
let a=[7, 10, 4, 3, 20, 15];
let k=3;
let arr_heap=convertToMinheap(a);
console.log(kthSmallest(arr_heap,k))
function kthSmallest(arr_heap,k){
   
    let min;
    for(let i=0;i<k;i++){
        min=extractMin(arr_heap)
    }
    return min
}

//console.log(heap)