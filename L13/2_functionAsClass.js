function car(name,price){
    this.name=name;
    this.price=price;
}
car.prototype.print=function(){
    console.log("Name:",this.name);
    console.log("Price:",this.price);
}
let maruti= new car("brezza",10);

let audi= new car("a6",99);

maruti.print();
audi.print();