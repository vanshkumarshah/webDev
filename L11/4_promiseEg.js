let sabziLana = new Promise((res,rej)=>{
    let time=11;

    if(time>=8 && time <=13) res();
    else rej();
})
sabziLana
    .then(()=>{
        console.log("sabzi aagai");
    })
    .catch(()=>{
        console.log("sabzi khatam");
    })