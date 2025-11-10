let p= document.querySelector('p');

console.log(p);
// p.style.color='red';
// p.style.backgroundColor='yellow';

p.classList.add('myPara');
p.classList.remove('myPara');

setInterval(()=>{
    p.classList.toggle('myPara');
},20)