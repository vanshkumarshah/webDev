let person={
    name:'aman',
    'ag e':70,
    college:'BITS',
    '':'empty string',
    ' ':'space'
}
console.log(person);

console.log('Name:',person.name)
// console.log('Age:',person.'ag e')
console.log('College:',person.college)
console.log('Name:',person['name'])
console.log('Age:',person['ag e'])
console.log('College:',person['college'])
console.log(person[''])
console.log(person[' '])

for(let k in person){
    console.log(k,':',person[k]);
    console.log();
}
person.country='india';
console.log(person);

delete person.country;
console.log(person);