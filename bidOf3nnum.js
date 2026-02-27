let a = 10;
let b = 55;
let c = 32;
let biggest;

if (a > b && a > c) {
    biggest = a;
} else if (b > a && b > c) {
    biggest = b;
} else {
    biggest = c;
}

console.log("Biggest number is:", biggest);