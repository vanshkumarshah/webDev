function createCounter(){
    var cnt=10;
     function dec(){
        cnt--;
        return cnt;
    }
     function inc(){
        cnt++;
        return cnt;
    }
     function ret(){
        // cnt--;
        return cnt;
    }
    return{inc,ret,dec}

}
counter1= createCounter();
console.log(counter1.inc());
console.log(counter1.dec());
console.log(counter1.ret());
