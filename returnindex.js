function searchElement(arr, element) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === element) {
            return i;
        }
    }
    return "not found";
}
let arr = [5, 10, 15, 20];
console.log(searchElement(arr, 15));
console.log(searchElement(arr, 100));