type Point = {
    x : number;
    y : number;
};

let p1 : Point = {x:10, y:20}
let p2 : Point = {x:5, y:15}

type UserID = string;
type Score = number;

let myID : UserID = "user_123";
let myScore: Score = 95;

console.log(p1, myID, myScore);