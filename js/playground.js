
function greetStudent(name) {
    return "Welcome, " + name + "!";
}

console.log(greetStudent("Fasiha"));
function calculatePercentage(obtained, total) {
    return (obtained / total) * 100;
}

console.log(calculatePercentage(85, 100));
function calculateGrade(percentage) {
    if (percentage >= 80) {
        return "A";
    } else if (percentage >= 70) {
        return "B";
    } else if (percentage >= 60) {
        return "C";
    } else if (percentage >= 50) {
        return "D";
    } else {
        return "F";
    }
}

console.log(calculateGrade(85));