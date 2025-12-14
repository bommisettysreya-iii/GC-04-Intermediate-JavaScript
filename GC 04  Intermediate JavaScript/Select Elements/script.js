function selectElements() {

    // Get user inputs
    const idValue = document.getElementById("idInput").value;
    const classValue = document.getElementById("classInput").value;

    // Select element by ID
    const idElement = document.getElementById(idValue);
    if (idElement) {
        document.getElementById("output1").innerText =
            "Selected by ID: " + idElement.innerText;
    } else {
        document.getElementById("output1").innerText =
            "No element found with ID: " + idValue;
    }

    // Select element by Class
    const classElement = document.querySelector("." + classValue);
    if (classElement) {
        document.getElementById("output2").innerText =
            "Selected by Class: " + classElement.innerText;
    } else {
        document.getElementById("output2").innerText =
            "No element found with class: " + classValue;
    }

    // Select all <li> elements
    const listItems = document.querySelectorAll("li");
    let itemsText = "";

    listItems.forEach(item => {
        itemsText += item.innerText + " ";
    });

    document.getElementById("output3").innerText =
        "All <li> elements: " + itemsText;
}
