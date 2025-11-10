let btn=document.querySelector('button');
let cnt=document.getElementById('counterValue');

btn.addEventListener('click', function (){
    console.log('button clicked');
    counterValue.innerText= +counterValue.innerText+10
})