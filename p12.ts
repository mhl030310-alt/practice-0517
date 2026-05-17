class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name; 
        this.age = age;
    }

    greet(): void {
        console.log(`안녕하세요, 저는${this.name}이고${this.age}살이다.`);
    }
}

let person1 = new Person("김철수", 25);
let person2 = new Person("이영희", 30);

person1.greet(); 
person2.greet();