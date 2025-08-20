
const mainDisplay = document.getElementById('main-display');
const secondaryDisplay = document.querySelector('.secondary-display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let operation = '';
let lastInputType = '';

function updateDisplays() {
    mainDisplay.textContent = currentInput || '0';
    secondaryDisplay.textContent = operation;
}


buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('number-button') || button.classList.contains('decimal-button')) {
            // Si el último input fue igual, limpiar para nueva operación
            if (lastInputType === 'equal') {
                currentInput = '';
                operation = '';
            }
            currentInput += value;
            operation += value;
            lastInputType = 'number';
            updateDisplays();
        } else if (button.classList.contains('add-button') ||
                   button.classList.contains('subtract-button') ||
                   button.classList.contains('multiply-button') ||
                   button.classList.contains('divide-button')) {
            // Si el último input fue igual, continuar con el resultado
            if (lastInputType === 'equal') {
                operation = currentInput;
            }
            // Evita operadores duplicados
            if (operation === '' || /[+\-×÷]$/.test(operation)) return;
            operation += value;
            currentInput = '';
            lastInputType = 'operator';
            updateDisplays();
        } else if (button.classList.contains('equal-button')) {
            // Solo evalúa si la operación termina en número
            if (/[+\-×÷.]$/.test(operation)) return;
            let evalString = operation.replace(/×/g, '*').replace(/÷/g, '/');
            try {
                let result = eval(evalString);
                mainDisplay.textContent = result;
                currentInput = result.toString();
                operation = currentInput;
                lastInputType = 'equal';
            } catch {
                mainDisplay.textContent = 'Error';
            }
        } else if (button.classList.contains('clear-button')) {
            currentInput = '';
            operation = '';
            lastInputType = '';
            updateDisplays();
        } else if (button.classList.contains('delete-button')) {
            if (currentInput.length > 0) {
                currentInput = currentInput.slice(0, -1);
            }
            if (operation.length > 0) {
                operation = operation.slice(0, -1);
            }
            updateDisplays();
        }
    });
});

