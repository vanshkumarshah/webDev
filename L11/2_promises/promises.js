function success{
    console.log("promise fulfilled");
}
function failed{
    console.log("promise failed");
}
let p = new Promise(function(res,rej){
    setTimeout(() => {
        
    }, 3000);
} );
p.then(success,failed);