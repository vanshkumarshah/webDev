var s=[1,2,3,4]
console.log(s);

for (var i=0;i<s.length;i++){
    console.log(s[i]);
}
for(let k of s){
    console.log(k);
}
var b=[1,2,3,true,'hello World'];
b[10]='l';

console.log(b);