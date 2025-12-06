let key = document.querySelector(".arrow");
let input = document.querySelector(".inpt");

input.addEventListener("input", () => {
    let str = input.value;
    let numStr = parseInt(str);
    let pass = (numStr / 100) * 180;
    if (numStr<=100) {
        key.style.transform = `rotateZ(${pass}deg)`;
    }
});