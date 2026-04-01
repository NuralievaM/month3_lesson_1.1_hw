const heading=document.querySelector("h1");
const allowedColors = ["red", "orange", "yellow", "green", "blue", "purple"];
let promptColor = prompt("Выберите цвет: red, orange, yellow, green, blue, purple");

if (allowedColors.includes(promptColor)) {
    document.body.style.backgroundColor = promptColor;
    heading.innerText = `Фон изменен на цвет: ${promptColor}`;
} else {
    heading.innerText = "Ошибка! Введите корректный цвет";
}
// Использован метод includes() для проверки наличия введенного цвета в массиве 
// Использован template literal для отображения выбранного цвета в заголовке

