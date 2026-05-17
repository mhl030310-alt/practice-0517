let someValue : any = "이것은 문자열이다";
let strLength1: number = (someValue as string).length;
let strLength2: number = (<string>someValue).length;
console.log(strLength1, strLength2);