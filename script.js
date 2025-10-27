const colorDisplay = document.getElementById('color-display');
const optionsDiv = document.getElementById('options');
const feedbackDiv = document.getElementById('feedback');
const resetButton = document.getElementById('reset');

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}


function generateGame() {
    const correctColor = randomColor();
    colorDisplay.style.backgroundColor = correctColor;
    const options = [correctColor];

    for (let i = 0; i < 3; i++) {
        let randomOption;
        do {
            randomOption  = randomColor();

        } while(options.includes(randomOption));

        options.push(randomOption);
    }

    options.sort(() => Math.random() - 0.5);
    optionsDiv.innerHTML = '';

    options.forEach(color => {
        const button = document.createElement('button');
        button.textContent = color;
        button.addEventListener('click', () => checkAnswer(color, correctColor));
        optionsDiv.appendChild(button);
    });
    feedbackDiv.textContent = '';
}

function checkAnswer(selectedColor, correctColor) {
    if (selectedColor === correctColor) {
        feedbackDiv.textContent = 'Correct!';
        feedbackDiv.style.color = 'lime';
    } else {
        feedbackDiv.textContent = 'Try Again';
        feedbackDiv.style.color = 'red';
    }
}

resetButton.addEventListener('click', generateGame);
generateGame();