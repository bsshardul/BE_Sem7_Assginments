let myArray = [];

function updateDisplay() {
    document.getElementById("arrayDisplay").innerText =
        "Current Array: [" + myArray.join(", ") + "]";
}

function addElement() {
    let value = parseInt(document.getElementById("addValue").value);
    if (!isNaN(value)) {
        myArray.push(value);
        document.getElementById("message").innerText = `Added ${value} to array.`;
        updateDisplay();
    } else {
        document.getElementById("message").innerText = "Please enter a valid number to add.";
    }
    document.getElementById("addValue").value = "";
}

function removeElement() {
    let value = parseInt(document.getElementById("removeValue").value);
    let index = myArray.indexOf(value);

    if (index !== -1) {
        myArray.splice(index, 1);
        document.getElementById("message").innerText = `Removed ${value} from array.`;
    } else {
        document.getElementById("message").innerText = `${value} not found in array.`;
    }
    updateDisplay();
    document.getElementById("removeValue").value = "";
}

function checkValue() {
    let value = parseInt(document.getElementById("checkValue").value);
    let contains = myArray.includes(value);

    if (!isNaN(value)) {
        if (contains) {
            document.getElementById("message").innerText = `Array contains ${value}.`;
        } else {
            document.getElementById("message").innerText = `Array does not contain ${value}.`;
        }
    } else {
        document.getElementById("message").innerText = "Please enter a valid number to check.";
    }
    document.getElementById("checkValue").value = "";
}

function emptyArray() {
    myArray = [];
    document.getElementById("message").innerText = "Array has been emptied.";
    updateDisplay();
}
