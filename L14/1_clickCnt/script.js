let btn=document.querySelector('button');
let counterValue=document.querySelector('#counterValue');

let cnt=0;

btn.onclick=()=>{
    cnt++;
    counterValue.innerText =cnt;
    
}