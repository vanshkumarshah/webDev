function createCounter(){
    var cnt=0;
    return function increment(){
        cnt++;
        return cnt;
    }
    function decrement(){
        cnt--;
        console.log (cnt);
    }
    function getCount(){
        console.log (cnt);
    }
}

let y= createCounter();
y();