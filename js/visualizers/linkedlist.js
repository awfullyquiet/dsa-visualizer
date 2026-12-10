const node = document.querySelector(".list-node");
const rect = node.getBoundingClientRect();
const nodes = document.querySelectorAll(".list-node");
const pointerLayer = document.querySelector(".pointer-layer");
const pointer = document.getElementById("pointer-0");

//nodes connect garney laaaaaaaaa
function connectNodes(fromIndex, toIndex) {
    const firstNode = nodes[fromIndex].getBoundingClientRect();
    const secondNode = nodes[toIndex].getBoundingClientRect();
    const svgRect = pointerLayer.getBoundingClientRect();

    const startX = firstNode.right - svgRect.left;

    const endX = secondNode.left - svgRect.left;

    const y = firstNode.top + firstNode.height / 2 - svgRect.top;

    pointer.setAttribute("d", `M ${startX} ${y} H ${endX}`);
}
connectNodes(0, 1); //exampleeee only delete this