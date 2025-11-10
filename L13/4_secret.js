class person{
    #bgpr="my secret";
    constuctor(name , age){
        this.name=name;
        this.age=age;
    }
    getsecret(){
        return this.#bgpr;
    }
    get getName(){
        return this.name;
    }
     set setName(newName){
        this.name=newName;
    }
}
let p=new person("abc",56);
console.log(p.getsecret());
p.setName("def");
console.log(p.getName());