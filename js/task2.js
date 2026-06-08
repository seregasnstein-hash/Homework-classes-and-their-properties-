class User{
    default_age = 14
   
    get age(){
        return this.default_age
    }
    set age(value){
        if(value > 0 && value < 120){
            this.default_age = value;
        }
    }
   
}

const user1 = new User();
const user2 = new User();

console.log(user1)
console.log(user1.age)
user1.age = 20
console.log(user1.age)

console.log(user2)
console.log(user2.age)
user2.age = 121
console.log(user2.age)

