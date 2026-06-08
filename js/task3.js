class User{
    static type = 'User'
    static baseId = 0;
    constructor(name){
        this.id = User.baseId;
        User.baseId++;
        this.name = name;
        console.log(`User ${this.name} created!!!`)
    }
    comment(message){
        document.write(`${this.name} - ${message}`);
        document.write('<br>')
    }
}

const valerka = new User('Valerka');
valerka.comment('Hello, my name is Valerka!');


class Moderator extends User{
    static type = 'Moderator';

    constructor(name, age){
        super(name);
        this.age = age;
    }

    comment(message){
        document.write(`<b>${this.name} - ${message}</b>`);
        document.write('<br>')
    }

}

const alex = new Moderator('Alex', 25)
console.log(alex)
alex.comment('Hi, my name is Alex! I am a Moderator!')