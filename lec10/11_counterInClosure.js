function counter(){
    var cnt=0;
    return function(){
        cnt++;
        return cnt;
    }
}
let counter1 = counter();
let counter2 = counter();

console.log(counter1());
console.log(counter1());
console.log(counter1());
console.log(counter1());

console.log(counter2());
console.log(counter2());
console.log(counter2());
console.log(counter2());
