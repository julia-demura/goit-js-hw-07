const btnElem = document.querySelector('.change-color');
const colorSpanElem = document.querySelector('.color');
const bodyElem = document.body;
btnElem.addEventListener('click', () => {
  const randomColor = getRandomHexColor();
  bodyElem.style.backgroundColor = randomColor;
  colorSpanElem.textContent = randomColor;
})

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
