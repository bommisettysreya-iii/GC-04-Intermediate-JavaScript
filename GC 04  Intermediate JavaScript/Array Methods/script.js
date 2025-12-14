// Problem 1: Square of elements
function squareArray() {
    let A = document.getElementById("arrayA").value.split(",").map(Number);
    let B = A.map(num => num * num);

    document.getElementById("outputB").innerText =
        "Squared Array: " + B.join(", ");
}

// Problem 2: Sum of elements
function sumArray() {
    let C = document.getElementById("arrayC").value.split(",").map(Number);
    let sum = C.reduce((total, num) => total + num, 0);

    document.getElementById("outputSum").innerText =
        "Sum of Array: " + sum;
}

// Problem 3: Find duplicate elements
function findDuplicates() {
    let D = document.getElementById("arrayD").value.split(",").map(Number);
    let duplicates = [];

    for (let i = 0; i < D.length; i++) {
        if (D.indexOf(D[i]) !== D.lastIndexOf(D[i]) && !duplicates.includes(D[i])) {
            duplicates.push(D[i]);
        }
    }

    document.getElementById("outputDuplicates").innerText =
        "Duplicate Elements: " + (duplicates.length ? duplicates.join(", ") : "None");
}
