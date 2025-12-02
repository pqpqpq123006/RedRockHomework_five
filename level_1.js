//  编写一个函数 factorial(n) 计算 n! 
// 循环
function factorial(x) {
    let result = 1
    for (let i = x; i > 0; i--) {
        result *= i
    }
    return result
}
console.log(factorial(3))

// 递归
function factor(y) {
    if (y <= 1) {
        return 1
    }
    return y * factor(y - 1)
}
console.log(factor(3))