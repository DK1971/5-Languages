// Написать код, который при передаче пользователем языка: en, ru, de выводит в консоль соответствующее приветствие на указанном языке.

// Пример: de -> ‘Gutten tag!’

let lang = prompt("Введите название языка (RU, EN, DE):");

switch (lang?.trim().toUpperCase()) {
  case "EN":
    console.log("Hello!");
    break;
  case "RU":
    console.log("Привет!");
    break;
  case "DE":
    console.log("Guten tag!");
    break;
  default:
    console.log("Неизвестный язык!");
}
