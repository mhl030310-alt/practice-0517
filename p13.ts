class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(`${this.name}이(가) 음식을 먹는다.`);
    }
}

class Dog extends Animal {
    bark(): void {
        console.log(`${this.name}: 멍멍!`);
    }
}

class Employee extends Animal {
    job: string;

    constructor(name: string, job: string) {
        super(name); 
        this.job = job;
    }

    introduce(): void {
        console.log(`저는${this.name}이고, 직업은${this.job}이다.`);
    }
}
let myDog = new Dog("바둑이");
myDog.eat();  
myDog.bark();

let emp = new Employee("박민수", "개발자");
emp.eat();
emp.introduce(); 