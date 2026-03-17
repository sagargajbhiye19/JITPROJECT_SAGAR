function calculator(a, b, operator) {
    if (operator == '+') {
        return a + b;
    }
    if (operator == '-') {
        return a - b;
    }
    if (operator == '*') {
        return a * b;
    }
    if (operator == '/') {
        return a / b;
    }
}
console.log(
    calculator(150,250,"+")
);
console.log(
    calculator(200,50,"-")
);
console.log(
    calculator(15,10,"*")
);
console.log(
    calculator(200,10,"/")
);
