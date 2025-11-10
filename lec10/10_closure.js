function fun(){
    var a=10,b=20;
    function sum(a,b){
        return a+b;
    }
    return sum;
}
let func=fun();
func();