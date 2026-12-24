let a=5;
let b=2;
let flag=true;
let layer=1;
let count=0
console.log(a,b)
while(true){
    if( flag==true){
        if(a>=layer){
        a=a-layer;
        count++        
    }
     else{
        break;
    }
    }    
    if( flag==false ){
        if(b>=layer) {
        b=b-layer;
        count++       
    }
    else{
        break;
    }
}
   flag=!flag
   layer=layer*2
    
}
console.log(count)