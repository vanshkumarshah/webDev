let inp= document.querySelector('input');

inp.addEventListener('focus',function (){
    inp.classList.add('inp');
})
inp.addEventListener('focus',function (){
    inp.classList.remove('inp');
})