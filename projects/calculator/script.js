var display = document.getElementById("display");

/* Numbers */
function n00() { 
    display.value += "00"; 
}
function n0() { 
    display.value += "0"; 
}
function n1() { 
    display.value += "1"; 
}
function n2() { 
    display.value += "2"; 
}
function n3() { 
    display.value += "3"; 
}
function n4() { 
    display.value += "4"; 
}
function n5() { 
    display.value += "5"; 
}
function n6() { 
    display.value += "6"; 
}
function n7() {
     display.value += "7"; 
    }
function n8() { 
    display.value += "8"; 
}
function n9() { 
    display.value += "9"; 
}
/* Operators */
function add() { 
    display.value += "+"; 
}
function subtract() { 
    display.value += "-"; 
}
function multiply() { 
    display.value += "*";
}
function operator() { 
    display.value += "/"; 
}

/* Controls */
function ac() {
    display.value = "";
}

function del() {
    display.value = display.value.slice(0, -1);
}

function percent() {
    display.value = display.value / 100;
}

/* Calculation */
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
