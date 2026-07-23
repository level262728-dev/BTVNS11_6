let a = Number(prompt("Mời bạn nhập số a"));
let b = Number(prompt("Mời bạn nhập số b"));

let operator = prompt("Mời bạn nhập phép tính (+, -, *, /)");

let result;

switch (operator) {
  case "+":
    result = a + b;
    break;
  case "-":
    result = a - b;
    break;
  case "*":
    result = a * b;
    break;
  case "/":
    result = a / b;
    break;
  default:
    result = "Phép tính không hợp lệ!";
}

alert(`Kết quả: ${a} ${operator} ${b} = ${result}`);
