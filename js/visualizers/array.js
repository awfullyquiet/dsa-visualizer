const arrow = document.getElementById("movement-pointer")

function moveArrow(fromIndex, toIndex) {
    const startX = 30 + fromIndex * 76;
    const endX = 30 + toIndex * 76;
    const controlX = (startX + endX) / 2;
    arrow.setAttribute("d",`M ${startX} 100 Q ${controlX} 50 ${endX} 100`)
}

function vanishArrow() {
    arrow.setAttribute("d", "")
}


function highlightElement(index, state) {
    const elements = document.querySelectorAll(".array-value");

    const element = elements[index];

    if (!element) return;

    element.classList.remove("active", "success", "delete");

    element.classList.add(state);
}

function highlightRemove(index) {
    const elements = document.querySelectorAll(".array-value");
    const element = elements[index];
    element.classList.remove("active", "success", "delete");
} 


