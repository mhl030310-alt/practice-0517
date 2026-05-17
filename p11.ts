type HasName = { name: string };
type HasAge = { age: number };

type Employee = HasName & HasAge;

let emp: Employee = {
    name: "김철수",
    age: 30
};

console.log(emp); 

type Person = { name: string; age: number };
type Worker = { company: string; position: string };

type Developer = Person & Worker;

let dev: Developer = {
    name: "박민수",
    age: 28,
    company: "ABC회사",
    position: "프론트엔드 개발자"
};

console.log(dev);

