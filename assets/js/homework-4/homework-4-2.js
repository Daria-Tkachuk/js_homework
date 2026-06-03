// 2. Реалізувати функцію checkMultiplicity, яка приймає два числа і перевіряє, чи ділиться перше на друге націло (без залишку):

// checkMultiplicity(25, 5) // true
// checkMultiplicity(15, 3) // true
// checkMultiplicity(15, 5) // true
// checkMultiplicity(15, 4) // false

// Функція має повертати булеве значення: true, якщо ділиться без залишку, false - не ділиться без залишку.
// Примітка: використати оператор знаходження залишку від ділення %.

// function checkmultiplicity (num1, num2){
//     const dil = num1%num2;
//     if (dil===0){
//     return true;    
//     } else {
//         return false;
//     }
// }
// const result = checkmultiplicity (15,4);
// console.log(result);