function areaofTriangle() {
    let sideA = parseFloat(document.getElementById("sideA").value);
    let sideB = parseFloat(document.getElementById("sideB").value);
    let sideC = parseFloat(document.getElementById("sideC").value);

    if (sideA <= 0 || sideB <= 0 || sideC <= 0) {
        document.getElementById("areaT").innerHTML = "Error: Please check your values!";
    } else {
        let s = (sideA + sideB + sideC) / 2;
        let area = Math.sqrt(s * (s - sideA) * (s - sideB) * (s - sideC));
        document.getElementById("areaT").innerHTML = "Area of Triangle: " + area.toFixed(2) + " sq units";
    }
}


function areaOfCircle() {
    let radius = parseFloat(document.getElementById("radiusC").value);

    if (radius <= 0) {
        document.getElementById("areaC").innerHTML = "Error: Please check your values!";
    } else {
        let area = Math.PI * radius * radius;
        document.getElementById("areaC").innerHTML = "Area of Circle: " + area.toFixed(2) + " sq units";
    }
}


function areaOfSquare() {
    let side = parseFloat(document.getElementById("sideS").value);

    if (side <= 0) {
        document.getElementById("areaS").innerHTML = "Error: Please check your values!";
    } else {
        let area = side * side;
        document.getElementById("areaS").innerHTML = "Area of Square: " + area.toFixed(2) + " sq units";
    }
}


function areaOfRectangle() {
    let length = parseFloat(document.getElementById("lengthR").value);
    let breadth = parseFloat(document.getElementById("breadthR").value);

    if (length <= 0 || breadth <= 0) {
        document.getElementById("areaR").innerHTML = "Error: Please check your values!";
    } else {
        let area = length * breadth;
        document.getElementById("areaR").innerHTML = "Area of Rectangle: " + area.toFixed(2) + " sq units";
    }
}


function reset(shape) {
    if (shape === "triangle") {
        document.getElementById("sideA").value = '';
        document.getElementById("sideB").value = '';
        document.getElementById("sideC").value = '';
        document.getElementById("areaT").innerHTML = "Area of Triangle:";
    } else if (shape === "circle") {
        document.getElementById("radiusC").value = '';
        document.getElementById("areaC").innerHTML = "Area of Circle:";
    } else if (shape === "square") {
        document.getElementById("sideS").value = '';
        document.getElementById("areaS").innerHTML = "Area of Square:";
    } else if (shape === "rectangle") {
        document.getElementById("lengthR").value = '';
        document.getElementById("breadthR").value = '';
        document.getElementById("areaR").innerHTML = "Area of Rectangle:";
    }
}
