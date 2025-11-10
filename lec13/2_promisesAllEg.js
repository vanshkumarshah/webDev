let p1=new Promise((res,rej)=>{
    setTimeout(()=>{
       res("hello");
    },1000);
})
let p2=new Promise((res,rej)=>{
    setTimeout(()=>{
        res("world");
    },1000)
})
let p3=new Promise((res,rej)=>{
    res("how are you?");
})
Promise.all([p1,p2,p3]).then((d)=>{
    console.log(d);
})