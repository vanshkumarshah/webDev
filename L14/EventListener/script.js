let iron=document.querySelector('.ironman')
iron.addEventListener('click', (ev)=>{
    console.log(ev);
})
let box= document.querySelector('.box')

box.addEventListener('mouseenter',function (){
    console.log("mouse entered");
    document.querySelector('img').classList.remove('greyscale');
})
box.addEventListener('mouseleave',function (){
    console.log("mouse left");
    document.querySelector('img').classList.add('greyscale');
})




