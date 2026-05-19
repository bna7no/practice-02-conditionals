console.log("Практична робота №2");
console.log("Варіант 9");

// 1. Two Sum
function twoSum(nums, target) {

    for (let i = 0; i < nums.length; i++) {

        for (let j = i + 1; j < nums.length; j++) {

            if (nums[i] + nums[j] === target) {

                return [i, j];
            }
        }
    }

    return [];
}

console.log("1. Two Sum");
console.log(twoSum([2, 7, 11, 15], 9));


// 2. Valid Perfect Square
function isPerfectSquare(num) {

    for (let i = 1; i * i <= num; i++) {

        if (i * i === num) {

            return true;
        }
    }

    return false;
}

console.log("2. Perfect Square");
console.log(isPerfectSquare(16));
console.log(isPerfectSquare(14));


// 3. Power of Three
function isPowerOfThree(n) {

    if (n < 1) {
        return false;
    }

    while (n % 3 === 0) {

        n = n / 3;
    }

    return n === 1;
}

console.log("3. Power of Three");
console.log(isPowerOfThree(27));
console.log(isPowerOfThree(45));


// 4. Missing Number
function missingNumber(nums) {

    let n = nums.length;

    let expected = n * (n + 1) / 2;

    let actual = 0;

    for (let i = 0; i < nums.length; i++) {

        actual += nums[i];
    }

    return expected - actual;
}

console.log("4. Missing Number");
console.log(missingNumber([3, 0, 1]));


// 5. Single Number
function singleNumber(nums) {

    let result = 0;

    for (let i = 0; i < nums.length; i++) {

        result ^= nums[i];
    }

    return result;
}

console.log("5. Single Number");
console.log(singleNumber([4, 1, 2, 1, 2]));