let p1= new Promise((res,rej)=>{
    setTimeout(()=>{
        res("hello");
    },2000)
})
let p2=new Promise((res,rej)=>{
    setTimeout(()=>{
        res("wolrd");
    },1999)
})
Promise.race([p1,p2]).then((data)=>{
    console.log(data);
})