function findBiggest(a, b, c) {
    if (a > b && a > c) {
        return a;
    } else if (b > a && b > c) {
        return b;
    } else {
        return c;
    }
}

let result = findBiggest(12, 45, 30);
console.log("Biggest number is:", result);