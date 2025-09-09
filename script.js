document.getElementById('ano').textContent = new Date().getFullYear();

const darkModeBtn = document.getElementById('darkModeBtn');
darkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

let currentSize = 100;
const increaseBtn = document.getElementById('increaseText');
const decreaseBtn = document.getElementById('decreaseText');

increaseBtn.addEventListener('click', () => {
  currentSize += 10;
  document.body.style.fontSize = currentSize + '%';
});

decreaseBtn.addEventListener('click', () => {
  if (currentSize > 50) {
    currentSize -= 10;
    document.body.style.fontSize = currentSize + '%';
  }
});