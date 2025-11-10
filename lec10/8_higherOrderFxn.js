function fun(f){
    f();
}
function helloWorld(){
    console.log("hello World!");
}

fun(helloWorld);