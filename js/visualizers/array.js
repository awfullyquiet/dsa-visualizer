const arrow = document.getElementById("#movement-pointer")
function moveArrow(fromIndex, toIndex) {
    startX = 30 + fromIndex + 76;
    endX = 30 + toIndex + 76;
    controlX = (startX + endX) / 2;
    arrow.setAttribute("d",`M ${startX} 50 Q ${controlX} 0 ${endX} 50`)
}

moveArrow(0,3)