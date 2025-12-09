let favoriteNumber = 7;


const PI = 3.14;


let fullName = "dito narmania";
let age = 16;
console.log(`My name is ${fullName} and I am ${age} years old.`);



let city = "Paris";
let country = "France";
console.log(`City: ${city}, Country: ${country}`);


let numString = "45.8";
let result = parseFloat(numString) + 10;
console.log(result);


let boolValue = false;
let stringValue = String(boolValue);
console.log(stringValue);
console.log(typeof stringValue);

let value = "123abc";
let convertedNumber = Number(value);
let isNaNResult = isNaN(convertedNumber);
console.log(isNaNResult);


let sideA = 6;
let sideB = 8;
let area = sideA * sideB;
console.log(area);




let a = 5;
let b = 9;

[a, b] = [b, a];

console.log(`a: ${a}, b: ${b}`);




let randomInt = Math.floor(Math.random() * (20 - 1 + 1)) + 1;
console.log(randomInt)


let num = 7.81;
let roundedUp = Math.ceil(num);
let roundedDown = Math.floor(num);

console.log(`Rounded up: ${roundedUp}`);
console.log(`Rounded down: ${roundedDown}`);



let numbers = [42, 17, 29, 5];
let min = Math.min(...numbers);
let max = Math.max(...numbers);

console.log(`Minimum: ${min}`);
console.log(`Maximum: ${max}`);





let str = "7";
let numm = 2;

console.log(str + numm); 
console.log(str * numm);

// console.log(str + numm);  რადგან ცვლაი str არის 7 და სტრინგიანია მაგიტომ 7 და 2 ერთმანეთს შეუერთდება და მივიღებთ 72 ოღონდ სტრინგის სახით

// console.log(str * numm);  რადგან 2 არის number მაშინ ცვლადი str ანუ "7" number-ის სახით ჩაიწერება და ჩვეულებრივადდ 2 გამრავლდება 7ზე და მივიღებთ 14-ს number integer სახით