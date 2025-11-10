function secureBankAccount(){
    var bal=0;
    function deposit(v){
        bal+=v;
        return `after deposit bal= $${bal}`;
    }
    function withdraw(v){
        bal-=v;
        return `after withdraw bal= $${bal}`;
    }
    function checkBal(v){
        return `right now bal= $${bal}`;
    }
    return{deposit,withdraw,checkBal}
}
//balance=0;
let account=secureBankAccount();
console.log(account.deposit(100));//balance:100
console.log(account.withdraw(50));//balance:50
console.log(account.checkBal());//50