const display = document.querySelector(".display"),
    copyText = document.querySelector(".copy-text"),
    copyBtn = document.querySelector(".copy-svg"),
    from = document.querySelector(".generator-form"),
    slider = document.querySelector(".slider"),
    lengthValue = document.querySelector(".lenght span"),
    options = document.querySelectorAll(".option input[type='checkbox']"),

    strengthText = document.querySelector(".strength-text"),
    strengthIndicator = document.querySelectorAll(".strength-indicator div"),
    generateBtn = document.querySelector(".generate-btn"),

    characters = {
        uppercase: ["ABCDEFGHIJKLMNOPQRSTUVWXYZ", 26],
        lowercase: ["abcdefghijklmnopqrstuvwxyz", 26],
        numbers: ["0123456789", 10],
        symbols: ["!@#$%^&*()_+~`|}{[]:;?><,./-=", 32]
    };
lengthValue.textContent = slider.value;
slider.addEventListener("input", function () {
    const value = (this.value - this.min) / (this.max - this.min) * 100;
    this.style.background = `linear-gradient(to right, #a3ffae ${value}%, #121119 ${value}%)`;
    lengthValue.textContent = this.value;
});

function calcStrength(length, count) {
    const strength = length * Math.log2(count);
    if (strength < 28) {
        return { text: "Weak", level: 1 };
    } else if (strength < 59) {
        return { text: "Medium", level: 2 };
    } else if (strength < 128) {
        return { text: "Strong", level: 3 };
    } else {
        return { text: "Very Strong", level: 4 };
    }
}
function styleBars(color, level) {
    strengthIndicator.forEach((indicator) => {
        if (indicator.id <= level) {
            indicator.style.backgroundColor = color;
        } else {
            indicator.style.backgroundColor = "#121119";
        }
    });
}
function ratingStrength(level) {
    switch (level) {
        case 1:
            return styleBars('hsl(0, 91%, 63%)', level);
        case 2:
            return styleBars('hsl(13, 95%, 66%)', level);
        case 3:
            return styleBars('hsl(42, 91%, 68%)', level);
        case 4:
            return styleBars('hsl(127, 100%, 82%)', level);
        default:
            throw new Error('Invalid value for numBars');
    }
}
function genratpassword(e) {
    e.preventDefault();
    let includedCharacters = "",
        password = "",
        count = 0;
    options.forEach(option => {
        if (option.checked) {
            includedCharacters += characters[option.id][0];
            count += characters[option.id][1];
        }
    });
    if (includedCharacters) {
        for (let i = 0; i < slider.value; i++) {
            let randomIndex = Math.floor(Math.random() * includedCharacters.length),
                chars = includedCharacters[randomIndex],
                randCharIndex = Math.floor(Math.random() * chars.length);
            password += chars[randCharIndex];
        }
    }
    const strength = calcStrength(slider.value, count);
    strengthText.textContent = strength.text;
    display.textContent = password;
    ratingStrength(strength.level);
    password = "";

}
const copyPassword = async () => {
    navigator.clipboard.writeText(display.textContent)
        .then(() => {
            copyText.style.opacity = "1";
            setTimeout(() => {
                copyText.style.opacity = "0";
            }, 1000);
        })
        .catch(err => {
            console.error("Failed to copy password:", err);
        });
}

// generateBtn.click();
onload = () => {
    generateBtn.click();
}
from.addEventListener("submit", genratpassword);
copyBtn.addEventListener("click", copyPassword);