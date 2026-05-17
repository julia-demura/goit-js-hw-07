const textInput = document.querySelector('#name-input');
const output = document.querySelector('#name-output');

textInput.addEventListener('input', (event) => {
    const trimText = event.currentTarget.value.trim()
    if (trimText === '') {
        output.textContent = 'Anonymous';
    } else {
        output.textContent = trimText;
    }
});