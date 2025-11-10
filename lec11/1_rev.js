function createCounter(){
     cnt=0;
    return function (){
        cnt++;
        return cnt;
    }
}
let counter= createCounter();
console.log(counter());
console.log(counter());
console.log(counter());
let counter1= createCounter();
console.log(counter());
console.log(counter());
console.log(counter());