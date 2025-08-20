// 1.problem
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello"));
// output 'olleh'

// 2.problem
function countVowels(str) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("programming")); 
//output= 3

// 3.problem

function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false

// 4.problem

function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax([5, 1, 9, 3])); // 9

// 5.problem

function removeDuplicates(arr) {
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]

// 6.problem

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4])); // 10

// 7.problem

function findEvens(arr) {
  return arr.filter(num => num % 2 === 0);
}

console.log(findEvens([1, 2, 3, 4, 5, 6])); // [2, 4, 6]

// 8.problem

function capitalizeWords(str) {
  return str.split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
}

console.log(capitalizeWords("hello world")); // "Hello World"

// 9.problem

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5)); // 120

// 10.problem

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPong();