class Car{
    constructor(name,price){
        this.name=name;
        this.price=price;
    }
    print(){
    console.log("Name:",this.name);
    console.log("Price:",this.price);
    }
}
let maruti=new Car("brezza",10);
console.log(maruti);
maruti.print();