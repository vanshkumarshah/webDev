function sortArr(a){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
            a.sort((a,b)=>a-b);
            res(a);
        },3000)
    })
}
function sortArr2(a){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
            a.sort((a,b)=>a-b);
            res(a);
        },1000)
    })
}
let arr1=[4,2,5,6,1];
let arr2=[3,0,9,8,7];

Promise.all([sortArr(arr1),sortArr2(arr2)]).then(data=>{
    console.log(data);
    let newarr=[...data[0],...data[1]];
    console.log(newarr);
})