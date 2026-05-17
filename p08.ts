interface User {
    name: string;
    age: number;
    email: string;
    nickname?: string; 
}

let user1: User = {
    name: "김철수",
    age: 25,
    email: "chulsoo@example.com"
};

let user2: User = {
    name: "이영희",
    age: 30,
    email: "younghee@example.com",
    nickname: "영영"
};

function printUser(user: User): void {
    console.log(`이름:${user.name}, 나이:${user.age}`);
}

printUser(user1); 