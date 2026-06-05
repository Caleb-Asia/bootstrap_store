function multiply(int1,int2,int3) {
    return int1 * int2 * int3
}
console.log(multiply(1, 2, 3))

function convertToSeconds(minutes) {
    return minutes * 60
}
console.log(convertToSeconds(7))

function fahrenheitToCelsius(temperature) {
    return (temperature - 32) * 5 / 9
}
console.log(fahrenheitToCelsius(67))

function reverseStr(str) { 
     return str.split("").reverse().join("");
}

console.log(reverseStr("Javascript"))

function countVowels(str) {
    const vowels = 'aeiou';
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    return count;
}
function isPrime(num) {
    if (num <= 1) 
        return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) 
            return false;
    }
    return true;
}
