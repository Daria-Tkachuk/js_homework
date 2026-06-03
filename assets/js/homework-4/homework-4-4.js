// 4. Реалізувати функції розрахунку площі (або поверхні) наступної фігури (тіла): трикутника, прямокутника (або конуса, паралелепіпеда) в залежності від переданих розмірів фігури. Функція повинна повернути обчислене значення. Мінімум для однієї фігури на вибір.
// Наприклад, для розрахунку площі квадрата функція має приймати довжину сторони, а площі прямокутника - довжини двох сторін.

//  triangle
//  1/2bh - b-сторона h-висота

// function triangle(a, b, c, h) {
//   let s = 0;
//   if (a + b > c && a + c > b && b + c > a && a > 0 && b > 0 && c > 0 && h > 0) {
//     return (s = (1 / 2) * b * h);
//   } else {
//     return false;
//   }
// }
// const squareTri = triangle(4, 3, 3, 6);
// console.log(squareTri);

// rectangle

// function rectangle(a, b) {
//   let s = 0;
//   if (a > 0 && b > 0) {
//     return (s = a + b);
//   } else {
//     return "невірні значення";
//   }
// }
// const squaRect = rectangle(2, 4);
// console.log(squaRect);

// cone
// S_полн = π·r·(r + l).
// Вершина конуса — точка, з якої виходять всі твірні.
// Основа конуса — плоска поверхня, зазвичай круг, площа якої обчислюється як S_осн = π·r², де r — радіус основи
// Твірна конуса (l) — відрізок, що з’єднує вершину конуса з точкою на межі основи

// function cone(r, l) {
//   let s = 0;
//   if (r > 0 && l > 0) {
//     return (s = 3.14 * r * (r + l));
//   } else {
//     return "невірні данні";
//   }
// }
// const squareCon = cone(2, 3);
// console.log(squareCon);

// parallelepiped
// S = 2(ab + bc + ac), де a, b, c - довжина, ширина та висота

// function paral(a, b, c) {
//   let s = 0;
//   if ((a > 0, b > 0, c > 0)) {
//     return (s = 2 * (a * b + b * c + a * c));
//   } else {
//     return "невірні данні";
//   }
// }
// const squareParal = paral(2, 4, 5);
// console.log(squareParal);
