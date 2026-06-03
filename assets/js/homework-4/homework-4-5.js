// 5. *(за бажанням)

// Реалізувати функцію, яка приймає число і повертає булеве значення, чи воно просте (просте число ділитися без залишку тільки на себе і на одиницю).

function isNumber(a) {
  let x = 0;
  if (a < 1) {
    x = a % 2;
  } else if (x === 0) {
  } else if ((x = 1)) {
    return true;
  } else {
    return false;
  }
}
const bulNumber = isNumber(1);
console.log(bulNumber);
// const bulNumber = isNumber (prompt("Please input number"));
// console.log(bulNumber);
