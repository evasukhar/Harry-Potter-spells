const colorInput = document.querySelector('#colorInput')
const body = document.querySelector('body');
colorInput.addEventListener('input', function () {
    body.style.backgroundColor = colorInput.value;
});
let magicInput = document.querySelector('#magicInput');
let magicButton = document.querySelector('#castBtn');
let messageBox = document.querySelector('#messageBox');
magicButton.addEventListener('click', function () {
    let spell = magicInput.value.toLowerCase();
    if (spell === 'lumos') {
        body.style.backgroundColor = '#fff3b0';
        messageBox.textContent = '💡 the light is on!';
        messageBox.style.color = 'black';
    }
    else if (spell === 'avada') {
        body.style.backgroundColor = '#00ff00';
        messageBox.textContent = '🐍 oh no this spell is banned!';
        messageBox.style.color = 'black';
    }
    else if (spell === 'incendio') {
        body.style.backgroundColor = '#ff5125ff';
        messageBox.textContent = 'aaah everything is on fire!';
        messageBox.style.color = 'black';
    }
    else if (spell === 'nox') {
        body.style.backgroundColor = '#3b3533ff';
        messageBox.textContent = 'the light is off';
        messageBox.style.color = 'black';
    }
    else if (spell === 'vingardium leviosa') {
        body.style.backgroundColor = '#a4cbf0ff';
        messageBox.textContent = 'wow I am floating!';
        messageBox.style.color = 'black';
    }

    else {
        messageBox.textContent = '🤔 hm i dont know this spell. try aggain!';
        messageBox.style.color = 'gray';
    }
    magicInput.value = '';
});