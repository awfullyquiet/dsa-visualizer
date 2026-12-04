const arrow = document.getElementById("movement-pointer")
function moveArrow(fromIndex, toIndex) {
    startX = 30 + fromIndex * 76;
    endX = 30 + toIndex * 76;
    controlX = (startX + endX) / 2;
    arrow.setAttribute("d",`M ${startX} 100 Q ${controlX} 50 ${endX} 100`)
}

function vanishArrow() {
    arrow.setAttribute("d", "")
}

