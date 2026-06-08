// =====================================
// ELEMENT REFERENCES
// =====================================

const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const strengthPercentage = document.getElementById("strengthPercentage");

const charCount = document.getElementById("charCount");
const entropy = document.getElementById("entropy");
const crackTime = document.getElementById("crackTime");

const feedbackList = document.getElementById("feedbackList");

const togglePassword = document.getElementById("togglePassword");
const themeToggle = document.getElementById("themeToggle");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const generatedPassword =
document.getElementById("generatedPassword");

// =====================================
// REQUIREMENT ELEMENTS
// =====================================

const lowercaseItem =
document.getElementById("lowercase");

const uppercaseItem =
document.getElementById("uppercase");

const numbersItem =
document.getElementById("numbers");

const specialItem =
document.getElementById("special");

const lengthItem =
document.getElementById("length");

// =====================================
// REGEX PATTERNS
// =====================================

const lowercaseRegex = /[a-z]/;
const uppercaseRegex = /[A-Z]/;
const digitRegex = /[0-9]/;
const specialRegex = /[^A-Za-z0-9]/;

// =====================================
// EVENT LISTENERS
// =====================================

passwordInput.addEventListener(
    "input",
    analyzePassword
);

togglePassword.addEventListener(
    "click",
    toggleVisibility
);

themeToggle.addEventListener(
    "click",
    toggleTheme
);

generateBtn.addEventListener(
    "click",
    generatePassword
);

copyBtn.addEventListener(
    "click",
    copyGeneratedPassword
);

// =====================================
// MAIN ANALYSIS FUNCTION
// =====================================

function analyzePassword() {

    const password =
    passwordInput.value;

    let score = 0;

    let suggestions = [];

    charCount.textContent =
    password.length;

    // ==========================
    // LOWERCASE CHECK
    // ==========================

    if(lowercaseRegex.test(password)) {

        score++;

        setValid(
            lowercaseItem,
            "Contains lowercase letters"
        );

    } else {

        setInvalid(
            lowercaseItem,
            "Contains lowercase letters"
        );

        suggestions.push(
            "Add lowercase letters."
        );
    }

    // ==========================
    // UPPERCASE CHECK
    // ==========================

    if(uppercaseRegex.test(password)) {

        score++;

        setValid(
            uppercaseItem,
            "Contains uppercase letters"
        );

    } else {

        setInvalid(
            uppercaseItem,
            "Contains uppercase letters"
        );

        suggestions.push(
            "Add uppercase letters."
        );
    }

    // ==========================
    // DIGIT CHECK
    // ==========================

    if(digitRegex.test(password)) {

        score++;

        setValid(
            numbersItem,
            "Contains numbers"
        );

    } else {

        setInvalid(
            numbersItem,
            "Contains numbers"
        );

        suggestions.push(
            "Add at least one number."
        );
    }

    // ==========================
    // SPECIAL CHARACTER CHECK
    // ==========================

    if(specialRegex.test(password)) {

        score++;

        setValid(
            specialItem,
            "Contains special characters"
        );

    } else {

        setInvalid(
            specialItem,
            "Contains special characters"
        );

        suggestions.push(
            "Add special characters."
        );
    }

    // ==========================
    // LENGTH CHECK
    // ==========================

    if(password.length >= 12) {

        score++;

        setValid(
            lengthItem,
            "At least 12 characters"
        );

    } else {

        setInvalid(
            lengthItem,
            "At least 12 characters"
        );

        suggestions.push(
            "Increase length to 12+ characters."
        );
    }

    // ==========================
    // BONUS SCORE FOR LONG PASSWORDS
    // ==========================

    if(password.length >= 16) {
        score += 1;
    }

    if(password.length >= 20) {
        score += 1;
    }

    updateStrength(score);

    updateSuggestions(suggestions);

    calculateEntropy(password);
}

// =====================================
// VALIDATION UI FUNCTIONS
// =====================================

function setValid(element, text){

    element.classList.remove("invalid");

    element.classList.add("valid");

    element.textContent =
    "✅ " + text;
}

function setInvalid(element, text){

    element.classList.remove("valid");

    element.classList.add("invalid");

    element.textContent =
    "❌ " + text;
}

// =====================================
// STRENGTH CALCULATION
// =====================================

function updateStrength(score){

    let percentage = 0;

    let color = "";

    let label = "";

    if(score <= 2){

        percentage = 25;

        color = "#ef4444";

        label = "Weak";

    }

    else if(score <= 4){

        percentage = 60;

        color = "#f59e0b";

        label = "Medium";

    }

    else if(score <= 6){

        percentage = 85;

        color = "#22c55e";

        label = "Strong";

    }

    else{

        percentage = 100;

        color = "#16a34a";

        label = "Very Strong";

    }

    strengthBar.style.width =
    percentage + "%";

    strengthBar.style.background =
    color;

    strengthText.textContent =
    label;

    strengthPercentage.textContent =
    percentage + "%";
}

// =====================================
// FEEDBACK ENGINE
// =====================================

function updateSuggestions(list){

    feedbackList.innerHTML = "";

    if(list.length === 0){

        const li =
        document.createElement("li");

        li.textContent =
        "Excellent! Your password meets all requirements.";

        feedbackList.appendChild(li);

        return;
    }

    list.forEach(item => {

        const li =
        document.createElement("li");

        li.textContent = item;

        feedbackList.appendChild(li);

    });

}

// =====================================
// ENTROPY CALCULATOR
// =====================================

function calculateEntropy(password){

    let charsetSize = 0;

    if(/[a-z]/.test(password))
        charsetSize += 26;

    if(/[A-Z]/.test(password))
        charsetSize += 26;

    if(/[0-9]/.test(password))
        charsetSize += 10;

    if(/[^A-Za-z0-9]/.test(password))
        charsetSize += 32;

    if(charsetSize === 0){

        entropy.textContent =
        "0 bits";

        crackTime.textContent =
        "Unknown";

        return;
    }

    const entropyValue =
    (
        password.length *
        Math.log2(charsetSize)
    ).toFixed(2);

    entropy.textContent =
    entropyValue + " bits";

    crackTime.textContent =
    estimateCrackTime(entropyValue);
}

// =====================================
// CRACK TIME ESTIMATION
// =====================================

function estimateCrackTime(bits){

    bits = Number(bits);

    if(bits < 30)
        return "Seconds";

    if(bits < 40)
        return "Minutes";

    if(bits < 50)
        return "Hours";

    if(bits < 60)
        return "Days";

    if(bits < 70)
        return "Months";

    if(bits < 80)
        return "Years";

    if(bits < 100)
        return "Hundreds of Years";

    return "Practically Unbreakable";
}

// =====================================
// PASSWORD VISIBILITY
// =====================================

function toggleVisibility(){

    if(passwordInput.type === "password"){

        passwordInput.type = "text";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i>';

    }

    else{

        passwordInput.type = "password";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye"></i>';

    }

}

// =====================================
// DARK / LIGHT MODE
// =====================================

function toggleTheme(){

    document.body.classList.toggle(
        "dark"
    );

    const icon =
    themeToggle.querySelector("i");

    if(
        document.body.classList.contains(
            "dark"
        )
    ){

        icon.className =
        "fa-solid fa-sun";

    }

    else{

        icon.className =
        "fa-solid fa-moon";

    }

}

// =====================================
// PASSWORD GENERATOR
// =====================================

function generatePassword(){

    const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[]<>?/";

    let password = "";

    const length = 16;

    for(let i = 0; i < length; i++){

        password += chars.charAt(

            Math.floor(
                Math.random() *
                chars.length
            )

        );

    }

    generatedPassword.value =
    password;

}

// =====================================
// COPY PASSWORD
// =====================================

function copyGeneratedPassword(){

    if(
        generatedPassword.value === ""
    ){

        alert(
            "Generate a password first."
        );

        return;
    }

    navigator.clipboard.writeText(
        generatedPassword.value
    );

    alert(
        "Password copied successfully."
    );

}