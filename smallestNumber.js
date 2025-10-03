const numbers = [10, 5, 20, 2, 15];
let smallestNumber = numbers[0]; // Initialize with the first element

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < smallestNumber) {
        smallestNumber = numbers[i];
    }
}
console.log(smallestNumber); // Output: 2
