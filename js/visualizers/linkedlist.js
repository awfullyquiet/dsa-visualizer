//nodes connect garney function
function connectNodes(fromIndex, toIndex) {

    const nodes = document.querySelectorAll(".list-node, .null-node");
    const pointerLayer = document.querySelector(".pointer-layer");

    // Calculate coords of node index
    const firstNode = nodes[fromIndex].getBoundingClientRect();
    const secondNode = nodes[toIndex].getBoundingClientRect();
    const svgRect = pointerLayer.getBoundingClientRect();

    const startX = firstNode.right - svgRect.left;
    const endX = secondNode.left - svgRect.left;
    const y = firstNode.top + firstNode.height / 2 - svgRect.top;

    
    const id = `pointer-${fromIndex}`;

    let pointer = document.getElementById(id);
// create svg if not created already
    if (!pointer) {
        pointer = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        pointer.setAttribute("id", id);
        pointer.setAttribute("stroke", "currentColor");
        pointer.setAttribute("stroke-width", "2");
        pointer.setAttribute("fill", "none");
        pointer.setAttribute("marker-end", "url(#list-arrowhead)");

        pointerLayer.appendChild(pointer);
    }

    // connect
    pointer.setAttribute("d", `M ${startX} ${y} H ${endX}`);

    return pointer;
}
connectNodes(0, 1); //exampleeee only delete this la

connectNodes(1, 2);

connectNodes(2, 3);


function highlightNode(index, state) {
    const nodes = document.querySelectorAll(".list-node");

    const node = nodes[index];

    if (!node) return;

    node.classList.remove("active", "success", "delete");

    node.classList.add(state);
}

function highlightRemove(index) {
    const nodes = document.querySelectorAll(".list-node");
    const node = nodes[index];

    if (!node) return;

    node.classList.remove("active", "success", "delete");
}

highlightNode(0, "success"); ////exampleeee

function highlightPointer(index, state) {
    const pointer = document.getElementById(`pointer-${index}`);
    if (!pointer) return;
    pointer.classList.remove("active", "success", "delete");
    pointer.classList.add(state);
}

highlightPointer(0, "success"); ////exampleeee

function highlightRemovePointer(index) {
    const pointer = document.getElementById(`pointer-${index}`);
     if (!pointer) return;

    pointer.classList.remove("active", "success", "delete");
}

function removePointer(index) {
    const pointer = document.getElementById(`pointer-${index}`);
    if (!pointer) return;
    pointer.remove();
}