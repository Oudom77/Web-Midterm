

const myPassword = document.getElementById("password");
const myMessage = document.getElementById("warning");

function conditionCheck(condition) {
    if (condition < 2) {
        myMessage.style.color = "red";
    } else if (condition == 2) {
        myMessage.style.color = "brown";
    } else {
        myMessage.style.color = "green";
        myMessage.textContent = "Password is strong";
    }
}

function checkPassword() {
    condition = 0;
    if (myPassword.value.length >= 8) {
        condition++;
        conditionCheck(condition);

        if (!/[0-9]/.test(myPassword.value)) {
            myMessage.textContent = "Password must contain at least one number.";
        } else {
            condition++;
            conditionCheck(condition);
        }
        
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(myPassword.value)) {
            myMessage.textContent = "Password must contain at least one special character.";
        } else {
            condition++;
            conditionCheck(condition);
        }
        
    } else {
        myMessage.style.color = "red";
        myMessage.textContent = "Password must be at least 8 characters long.";
    }
}

myPassword.addEventListener("input", checkPassword);

