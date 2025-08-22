const container = document.querySelector('.container');
const btn = document.createElement('button');
btn.textContent = 'Answer the question';
document.body.insertBefore(btn, container);
const body = document.querySelector('body');
function randomRGB() {
  const r = Math.floor(Math.random() * 256);   // 0–255
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}
function createSquare(sideLength) {
    container.innerHTML = '';
    const totalSquares = sideLength * sideLength;
    const squareSize = 560/sideLength
    for(let i = 0; i < totalSquares; i++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.style.width = `${squareSize}px`;
            square.style.height = `${squareSize}px`;
            // square.addEventListener('mouseover', () => {
            //     square.style.backgroundColor = randomRGB();
            // });
            square.dataset.shade = 0;  // store the current darkness level (0–10)
            square.addEventListener('mouseover', () => {
                let shade = parseInt(square.dataset.shade, 10);
                if (shade < 10) {
                    shade++;
                    square.dataset.shade = shade;
        // Darken by reducing brightness
            square.style.backgroundColor = `rgba(0, 0, 0, ${shade / 10})`;
            }});
            container.appendChild(square);
        }}
createSquare(4);



btn.addEventListener('click', () => {

    const sideLength = parseInt(prompt('Enter the number of squares per side (1-200):'), 0);
    if(sideLength > 0 && sideLength <= 200) {
       createSquare(sideLength);       }
    
    else{
        alert('Please enter a valid number between 1 and 200.');
    }}
);
