const container = document.querySelector("#container");
const colorContainer = document.querySelector(".color_container");
const randomColors = document.querySelector(".random_colors");
const resultColor = document.querySelector(".result_color");

const professionalColors = ["#e74c3c","#27ae60","#2980b9","#f1c40f","#d2691e","#8e44ad","#1abc9c","#3498db","#e67e22","#2ecc71","#9b59b6","#34495e","#f39c12","#16a085","#c0392b","#7f8c8d","#ffa07a","#ff7f50","#ff69b4","#ff6347","#20b2aa","#778899","#556b2f","#6a5acd","#b0c4de","#4682b4","#dc143c","#00ced1","#8b008b","#ff8c00","#4169e1"];
const form = document.querySelector("form");

randomColors.querySelectorAll("button").forEach((btn) => {
    const selectedColor = Math.floor(Math.random() * professionalColors.length);
    btn.style.backgroundColor = professionalColors[selectedColor];
    
    professionalColors[selectedColor] = professionalColors[professionalColors.length - 1];
    professionalColors[professionalColors.length - 1] = professionalColors[selectedColor];
    professionalColors.length--;
})

const warnMessage = (msg) => {
    if (document.querySelector(".warn_msg")) {
        return;
    }

    if (document.querySelector(".warn_msg")) {
        form.nextElementSibling.remove();
    }

    const warnMessageElm = document.createElement("p");
    warnMessageElm.classList.add("warn_msg");
    warnMessageElm.innerHTML = msg;

    colorContainer.insertAdjacentElement("beforeend", warnMessageElm);

    setTimeout(() => warnMessageElm.remove(), 1500);
}

const changeBackgroundColor = (color) => {
    const backgroundColor = color;

    if (!backgroundColor) {
        warnMessage("Plz enter a color to change");
        return;
    } 

    if (backgroundColor.trim() === "") {
        warnMessage("Do not enter empty spaces");
        return;
    }

    if (!CSS.supports("color", color)) {
        warnMessage("Invalid Color.");
        return;
    }

    resultColor.innerHTML = `Background-color: ${backgroundColor}`;
    container.style.backgroundColor = backgroundColor;
}

const chooseColor = (event) => {
    if (event.target.tagName === "BUTTON") {
        const color = event.target.style.backgroundColor;
        changeBackgroundColor(color);
    }
}

randomColors.addEventListener("click", chooseColor);

const onSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const {color} = Object.fromEntries(data.entries());
    changeBackgroundColor(color);

    form.reset();
}


form.addEventListener("submit", onSubmit);
