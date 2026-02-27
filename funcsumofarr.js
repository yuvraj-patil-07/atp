function findSum(arr) {
    let total=0;
    for (let i=0;i<arr.length; i++) {
        total+=arr[i];
    }
    return total;
}

let numbers = [10,20,30,40];
console.log("Sum is:", findSum(numbers));