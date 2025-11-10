class vehicle{
    constructor(company){
        this.company=company;
    }
    sayHello(){
        console.log("hellow !");
    }
}
class car extends vehicle{
    constructor(company, name, price){
        super(company);
        this.name=name;
        this.price=price;
    }
    print(){
        console.log("name:",this.name)
        console.log("price:",this.price)
        console.log("company:",this.company)
    }

}
let audi=new car("audi","a6",99);
let maruti=new car("maruti","brezza",10);
audi.print();
maruti.print();
maruti.sayHello();

console.log(car.prototype.__proto__==vehicle.prototype)
console.log(car.prototype.__proto__.__proto__==Object.prototype)
console.log(car.prototype);