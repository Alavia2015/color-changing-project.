const startBtn = document.getElementById('startBtn');
const colorCode = document.getElementById('colorCode');
const body = document.body;


let colorInterval = null;
let isRunning = false;

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    return hex;
}

function changeColor() {
    const newColor = getRandomColor();
    body.style.backgroundColor = newColor;
    colorCode.textContent = newColor;
    colorCode.style.color = newColor;
}


startBtn.addEventListener('click', function () {
    if (isRunning) return;


    startBtn.disabled = true;
    startBtn.textContent = 'Started! Changing...';
    isRunning = true;

    
    changeColor(); 
    colorInterval = setInterval(changeColor, 2000);

  
    document.querySelector('.info div:first-child').textContent = 'Color Changing  in Every 2 Seconds!';
});


window.addEventListener('beforeunload', function () {
    if (colorInterval) {
        clearInterval(colorInterval);
    }
});


body.style.backgroundColor = '#3498db';
colorCode.textContent = '#3498db';