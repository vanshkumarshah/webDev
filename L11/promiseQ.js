//1. FN READFILE TAKES 3 SEC FROM url='https://.fakeurl.com/solve.mp3';
//2. solve.mp3 is compressed to solve.zip in 3 sec
//3. solve.zip is uploaded to new url https://.fakeurl.com/solve.zip in 3sec
let part=url.split('/');
console.log(part);
let s=part.pop();
console.log(s);
s.shift('solve.zip');
console.log(s);

