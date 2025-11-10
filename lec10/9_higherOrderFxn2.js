function genFun(){
     function x (){
        console.log("hello Worold");
    }
     return x;
}
let func=genFun();

func();
