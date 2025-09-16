function tableFor() {
    let num = parseInt(document.getElementById("num1").value);
    let output = "";
    if (num >= 1) {
        for (let i = 1; i <= 10; i++) {
            output += `${num} x ${i} = ${num * i}<br>`;
        }
    } else {
        output = "Please enter a valid number.";
    }
    document.getElementById("Table1").innerHTML = output;
}

function tableWhile() {
    let num = parseInt(document.getElementById("num2").value);
    let output = "";
    let i = 1;
    if (num >= 1) {
        while (i <= 10) {
            output += `${num} x ${i} = ${num * i}<br>`;
            i++;
        }
    } else {
        output = "Please enter a valid number.";
    }
    document.getElementById("Table2").innerHTML = output;
}

function tableDoWhile() {
    let num = parseInt(document.getElementById("num3").value);
    let output = "";
    let i = 1;
    if (num >= 1) {
        do {
            output += `${num} x ${i} = ${num * i}<br>`;
            i++;
        } while (i <= 10);
    } else {
        output = "Please enter a valid number.";
    }
    document.getElementById("Table3").innerHTML = output;
}




function reset(tableId, inputId) {
    document.getElementById(inputId).value = '';
    document.getElementById(tableId).innerHTML = "Table:";
}
