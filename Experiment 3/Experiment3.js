function reverseString() {
    const str = document.getElementById("inputString").value;
    const reversed = str.split("").reverse().join("");
    document.getElementById("result").innerHTML = "Reversed String: " + reversed;
}

function replaceCharacters() {
    const str = document.getElementById("inputString").value;
    const charToReplace = document.getElementById("charToReplace").value;
    const replaceWith = document.getElementById("replaceWith").value;

    if (!charToReplace) {
        document.getElementById("result").innerHTML = "Please enter a character to replace.";
        return;
    }

    
    const regex = new RegExp(charToReplace, "g");
    const replaced = str.replace(regex, replaceWith);
    
    document.getElementById("result").innerHTML = "After Replacement: " + replaced;
}

function checkPalindrome() {
    const str = document.getElementById("inputString").value.toLowerCase().replace(/[^a-z0-9]/g, '');
    const reversed = str.split("").reverse().join("");
    if (str && str === reversed) {
        document.getElementById("result").innerHTML = "The string is a Palindrome.";
    } else {
        document.getElementById("result").innerHTML = "The string is NOT a Palindrome.";
    }
}

function reset() {
    document.getElementById("inputString").value = "";
    document.getElementById("charToReplace").value = "";
    document.getElementById("replaceWith").value = "";
    document.getElementById("result").innerHTML = "";
}
