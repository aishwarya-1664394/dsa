class Node{
    constructor(data,next){
        this.data=data;
        this.next=next||null
    }
}
let arr=[1,2,3,4,5,6,7];
let head=convertLL(arr);
function convertLL(arr){
    let head=new Node(arr[0]);
   let temp=head
    for(let i=1;i<arr.length;i++){
        temp.next=new Node(arr[i]);
        temp=temp.next
    }
    return head;
}
function traverse(head){
    let temp=head;
    while(temp!=null){
        console.log(temp.data);
        temp=temp.next
    }

}
// zeroSum(head)
// traverse(head)
function zeroSum(head){
    let prefixSum=[head.data];
    let temp=head.next;
    let dummy=new Node(-1);
    let temp1=dummy
    temp1.next=head
    let i=1;
    let map=new Map();
    map.set(0,temp1);
    map.set(head.data,head)
   while(temp!=null){
          prefixSum[i]=temp.data+prefixSum[i-1]
          if(map.has(prefixSum[i])){
            map.get(prefixSum[i]).next=temp.next;
          }
          else{
            map.set(prefixSum[i],temp)
          }
          temp=temp.next;
          i++;
   }
 //  traverse(dummy.next)

}
reorderList(head)
function reorderList(head){
     let slow=head;
     let fast=head;
     while(fast.next!=null && fast.next.next!=null){
        slow=slow.next;
        fast=fast.next.next
     }
     next=slow.next;
     slow.next=null;
    revhead=reverse(next);
    let temp1=head;
    let temp2=revhead;
    //traverse(head);
    while(temp1!=null && temp2!=null){
        nexttemp1=temp1.next;
        nexttemp2=temp2.next;
        temp1.next=temp2;
        temp2.next=nexttemp1;
        temp1=nexttemp1;
        temp2=nexttemp2
    }
  
    traverse(head)

    
}
function reverse(head){
    let temp=head;
    let prev=null;
    let next;
    while(temp!=null){
        next=temp.next;
        temp.next=prev;
        prev=temp;
        temp=next;
    }
    return prev;
}