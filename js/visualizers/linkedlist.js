//state
const state = {
  array: [],
  targetPosition: 0,
  targetValue: 0,
  size: 0,
  operation: "",
  applyButton: false,
  shiftDistance: 0,
  shiftUpDistance: 0,
  isAnimating: false,
};

// object to store all the dom references ,inputs and buttons
const dom = {
  displayCard: document.querySelector(".display.card"),
  LinkedListContainer: document.querySelector(".linkedlist-container"),
  LinkedListTrack: document.querySelector(".linkedlist-track"),
  playBackDiv: document.querySelector(".playback"),
  //inputs

  valuesInput: document.getElementById("input-values"),
  positionInput: document.getElementById("index-input"),
  valueInput: document.getElementById("value-input"),
  selectOperation: document.getElementById("operation-menu"),
  //buttons
  applyBtn: document.querySelector(".apply-linkedlist"),
  randomBtn: document.querySelectorAll(".btn:not(.apply-linkedlist)")[0],
  executeBtn: document.querySelectorAll(".btn:not(.apply-linkedlist)")[1],
  playBtn: document.querySelector(".play-btn"),
};

//validating and parsing the input
function parsedLinkedListInputs() {
  if (!validateField(dom.valuesInput, validateValues)) {
    return null;
  }

  return dom.valuesInput.value.split(",").map((value) => Number(value.trim()));
}

//dom manipulation functions
function renderLinkedList(arr) {
  clearAllPointers();
  const existingNodes = document.querySelectorAll(".node-wrapper");
  existingNodes.forEach((node) => node.remove());
  const existingNullNode = document.querySelector(".null-node");
  if (existingNullNode) {
    existingNullNode.remove();
  }
  for (let i = 0; i < state.size; i++) {
    const nodeWrapper = document.createElement("div");
    nodeWrapper.classList.add("node-wrapper");
    if (i == 0) {
      const headLabel = document.createElement("div");
      headLabel.classList.add("head-label");
      headLabel.textContent = "HEAD";
      nodeWrapper.appendChild(headLabel);
    }
    const listNode = document.createElement("div");
    listNode.classList.add("list-node");
    const nodeData = document.createElement("div");
    nodeData.classList.add("node-data");
    nodeData.textContent = arr[i];
    const nodeNext = document.createElement("div");
    nodeNext.classList.add("node-next");
    nodeNext.textContent = "P";
    const nodeIndex = document.createElement("div");
    nodeIndex.classList.add("node-index");
    nodeIndex.textContent = `Node ${i + 1}`;
    dom.LinkedListTrack.appendChild(nodeWrapper);
    nodeWrapper.append(listNode, nodeIndex);
    listNode.append(nodeData, nodeNext);
  }
  const tailNodeLabel = document.createElement("div");
  tailNodeLabel.classList.add("tail-label");
  tailNodeLabel.textContent = "TAIL";
  const lastNode = document.querySelectorAll(".node-wrapper")[state.size - 1];
  if (lastNode) {
    lastNode.appendChild(tailNodeLabel); //fix null node visible after last deletion
  }
  const nullNode = document.createElement("div");
  nullNode.classList.add("null-node");
  nullNode.textContent = "NULL";
  dom.LinkedListTrack.appendChild(nullNode);
  for (let i = 0; i <= state.size - 1; i++) {
    connectNodes(i, i + 1);
  }
}

//function to render operation information
function renderOperationInfo() {
  const existingDiv = document.querySelector(".information-div");
  if (existingDiv) {
    existingDiv.textContent = "";
  }
  const infoDiv = document.querySelector(".information-div");
  const infoPos = document.createElement("p");
  infoPos.textContent = `The target Position is: ${state.targetPosition}`;
  infoDiv.appendChild(infoPos);
  if (
    state.operation !== `Deletion at the beginning` &&
    state.operation !== `Deletion at the middle` &&
    state.operation !== `Deletion at the end`
  ) {
    const infoValue = document.createElement("p");
    infoValue.textContent = `The target value is: ${state.targetValue}`;
    infoDiv.appendChild(infoValue);
  }
  const infoOperation = document.createElement("p");
  infoOperation.textContent = `The operation is: ${state.operation}`;
  infoDiv.appendChild(infoOperation);
}

//function to show ready to play
function showReadyMessage() {
  if (dom.playBackDiv.querySelector(".ready-msg")) return;

  const readyDiv = document.createElement("div");
  readyDiv.classList.add("ready-msg");
  readyDiv.innerHTML = `<span> You can now play the button.</span>`;
  dom.playBackDiv.appendChild(readyDiv);
}

function createNewNodeForInsertion() {
  if (state.isAnimating) return;
  if (state.targetPosition < 1 || state.targetPosition > state.size + 1) {
    alert(`Position must be between 1 and ${state.size + 1}`);
    return;
  }
  //fix: can insert into null list
  if (state.size === 0) {
    commitInsertion();
    return;
  }
  state.isAnimating = true;
  resetVisualStateInsertion();

  const existingNodes = document.querySelectorAll(".node-wrapper");
  const nullNode = document.querySelector(".null-node");
  const targetNode =
    state.targetPosition <= state.size
      ? existingNodes[state.targetPosition - 1]
      : nullNode;
  if (!targetNode) {
    state.isAnimating = false;
    return;
  }

  const nodeWrapper = document.createElement("div");
  nodeWrapper.classList.add("node-wrapper", "new-node");

  const listNode = document.createElement("div");
  listNode.classList.add("list-node");
  const nodeData = document.createElement("div");
  nodeData.classList.add("node-data");
  nodeData.textContent = state.targetValue;
  const nodeNext = document.createElement("div");
  nodeNext.classList.add("node-next");
  nodeNext.textContent = "N";
  const newNodeIndex = document.createElement("div");
  newNodeIndex.classList.add("node-index");
  newNodeIndex.textContent = "New-Node";

  dom.LinkedListTrack.appendChild(nodeWrapper);
  nodeWrapper.append(listNode, newNodeIndex);
  listNode.append(nodeData, nodeNext);

  const trackRect = dom.LinkedListTrack.getBoundingClientRect();
  const targetRect = targetNode.getBoundingClientRect();
  const leftPos = targetRect.left - trackRect.left;
  const topPos = targetRect.top - trackRect.top + targetRect.height + 10;

  nodeWrapper.style.left = `${leftPos}px`;
  nodeWrapper.style.top = `${topPos}px`;
  insertion();
}

function clearAllPointers() {
  const pointerLayer = document.querySelector(".pointer-layer");
  if (pointerLayer) {
    pointerLayer
      .querySelectorAll(":scope > path")
      .forEach((path) => path.remove());
  }
}

function resetVisualStateInsertion() {
  // Remove any existing new-node
  const oldNewNode = document.querySelector(".new-node");
  if (oldNewNode) oldNewNode.remove();

  // Clear shift classes and CSS custom properties from previous runs
  document.querySelectorAll(".node-wrapper, .null-node").forEach((el) => {
    el.classList.remove("moving-right", "moving-up");
    el.style.removeProperty("--dx");
    el.style.removeProperty("--dy");
  });

  // Remove all highlight classes from nodes
  document.querySelectorAll(".list-node").forEach((node) => {
    node.classList.remove("active", "success", "delete", "moving-up");
    node.style.removeProperty("--dy");
  });

  // Clear and redraw only the original list connections
  clearAllPointers();
  for (let i = 0; i <= state.size - 1; i++) {
    connectNodes(i, i + 1);
  }
}

function handleRandom() {
    if (state.isAnimating) return;

    const size = Math.floor(Math.random() * 3) + 3;
    const values = [];

    for (let i = 0; i < size; i++) {
        const value = Math.floor(Math.random() * 100) + 1;
        values.push(value);
    }

    dom.valuesInput.value = values.join(",");

    handleApply();
}
//operations
//insertion
async function insertion() {
  const existingListNodes = document.querySelectorAll(
    ".node-wrapper:not(.new-node) .list-node",
  );
  const nullNode = document.querySelector(".null-node");
  const newNodeWrapper = document.querySelector(".new-node");
  const newListNode = newNodeWrapper.querySelector(".list-node");

  const allNodes = Array.from(
    document.querySelectorAll(".list-node, .null-node"),
  );

  const targetPosIndex = state.targetPosition - 1;

  const newNodeActualIndex = allNodes.indexOf(newListNode);
  const targetElement =
    targetPosIndex < state.size ? existingListNodes[targetPosIndex] : nullNode;
  const targetNodeActualIndex = allNodes.indexOf(targetElement);
  const prevNodeActualIndex =
    targetPosIndex > 0
      ? allNodes.indexOf(existingListNodes[targetPosIndex - 1])
      : -1;

  for (let i = 0; i < targetPosIndex; i++) {
  const isTargetPrev = i === targetPosIndex - 1;
  await highlightNode(i, "active", isTargetPrev);
}

  // Point new node to the target node
  if (targetNodeActualIndex !== -1) {
    connectNodes(newNodeActualIndex, targetNodeActualIndex, true);
    await animatePointer(newNodeActualIndex, "success");
  }

  // Point previous node to the new node
  if (prevNodeActualIndex >= 0) {
    connectNodes(prevNodeActualIndex, newNodeActualIndex);
    await animatePointer(prevNodeActualIndex, "active");
  }

  animateMovingRight();
  animationMovingUp();
}

function animatePointer(index, stateClass) {
  const pointer = document.getElementById(`pointer-${index}`);
  if (!pointer) return Promise.resolve();

  // Get exact length of the arrow path
  const length = pointer.getTotalLength();

  // Hide the line initially
  pointer.removeAttribute("marker-end");
  pointer.style.strokeDasharray = length;
  pointer.style.strokeDashoffset = length;

  // Apply color and trigger animation
  pointer.classList.remove("active", "success", "delete", "draw-arrow");
  void pointer.getBoundingClientRect(); // Force reflow
  pointer.classList.add(stateClass, "draw-arrow");

  return new Promise((resolve) => {
    pointer.addEventListener(
      "animationend",
      () => {
        // Clean up dash properties so future redraws stay solid
        pointer.setAttribute("marker-end", "url(#list-arrowhead)");
        pointer.style.strokeDasharray = "";
        pointer.style.strokeDashoffset = "";
        pointer.classList.remove("draw-arrow");
        resolve();
      },
      { once: true },
    );
  });
}

//function to animate moving nodes to the right
function animateMovingRight() {
  const item = document.querySelectorAll(
    ".node-wrapper:not(.new-node), .null-node",
  );
  const lastNode = item[item.length - 1];
  const secondLastNode = item[item.length - 2];
  const firstRect = secondLastNode.getBoundingClientRect();
  const secondRect = lastNode.getBoundingClientRect();
  state.shiftDistance = secondRect.left - firstRect.left;

  for (let i = item.length - 1; i >= state.targetPosition - 1; i--) {
    item[i].style.setProperty("--dx", `${state.shiftDistance}px`);
    item[i].classList.add("moving-right");
  }
}
//function to animate newNode going up
function animationMovingUp() {
  const existingNodes = document.querySelectorAll(
    ".node-wrapper:not(.new-node) .list-node",
  );
  const nullNode = document.querySelector(".null-node");
  const targetNode =
    state.targetPosition <= state.size
      ? existingNodes[state.targetPosition - 1]
      : nullNode;
  const newNodeWrapper = document.querySelector(".new-node");
  const newNode = newNodeWrapper?.querySelector(".list-node");
  if (!targetNode || !newNode || !newNodeWrapper) {
    state.isAnimating = false;
    return;
  }

  const targetRect = targetNode.getBoundingClientRect();
  const newNodeRect = newNode.getBoundingClientRect();

  state.shiftUpDistance = targetRect.top - newNodeRect.top;
  newNodeWrapper.style.setProperty("--dy", `${state.shiftUpDistance}px`);
  newNodeWrapper.classList.add("moving-up");

  animationPointerUp(newNodeWrapper, newNode);
}

function animationPointerUp(newNodeWrapper, newNode) {
  if (!newNodeWrapper || !newNode) return;
  const existingNodes = document.querySelectorAll(
    ".node-wrapper:not(.new-node) .list-node",
  );
  const nullNode = document.querySelector(".null-node");
  const allStaticNodes = [...existingNodes, nullNode];
  const pointerLayer = document.querySelector(".pointer-layer");

  const prevNode = existingNodes[state.targetPosition - 2];
  const targetNode =
    state.targetPosition <= state.size
      ? existingNodes[state.targetPosition - 1]
      : nullNode;

  if (!targetNode || !newNode || !newNodeWrapper) {
    state.isAnimating = false;
    return;
  }
  const prevPointer = document.getElementById(
    `pointer-${state.targetPosition - 2}`,
  );
  const nextPointer = document.getElementById(`pointer-${state.size + 1}`);

  function drawLine(pointer, fromRect, toRect, svgRect) {
    if (!pointer || !fromRect || !toRect) return;
    const startX = fromRect.right - svgRect.left;
    const startY = fromRect.top + fromRect.height / 2 - svgRect.top;
    const endX = toRect.left - svgRect.left;
    const endY = toRect.top + toRect.height / 2 - svgRect.top;
    pointer.setAttribute("d", `M ${startX} ${startY} L ${endX} ${endY}`);
  }
  function updateArrows() {
    const svgRect = pointerLayer.getBoundingClientRect();
    const newNodeRect = newNode.getBoundingClientRect();

    if (prevPointer && prevNode) {
      drawLine(
        prevPointer,
        prevNode.getBoundingClientRect(),
        newNodeRect,
        svgRect,
      );
    }

    if (nextPointer && targetNode) {
      drawLine(
        nextPointer,
        newNodeRect,
        targetNode.getBoundingClientRect(),
        svgRect,
      );
    }
    for (let i = state.targetPosition - 1; i < state.size; i++) {
      const pointer = document.getElementById(`pointer-${i}`);
      if (pointer && allStaticNodes[i] && allStaticNodes[i + 1]) {
        drawLine(
          pointer,
          allStaticNodes[i].getBoundingClientRect(),
          allStaticNodes[i + 1].getBoundingClientRect(),
          svgRect,
        );
      }
    }
  }

  let tracking = true;
  newNodeWrapper.addEventListener(
    "animationend",
    () => {
      tracking = false;
      updateArrows();
      updateNodes();
      setTimeout(() => {
        commitInsertion();
      }, 1500);
    },
    { once: true },
  );

  function frame() {
    updateArrows();
    if (tracking) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}
//function to update all the nodes
function updateNodes() {
  const ExistingNodeIndex = document.querySelectorAll(".node-index");
  const newNodeIndex = ExistingNodeIndex[ExistingNodeIndex.length - 1];
  const lastAnimatedIndex = ExistingNodeIndex.length - 2;
  for (let i = state.targetPosition - 1; i <= lastAnimatedIndex; i++) {
    ExistingNodeIndex[i].textContent = `Node ${i + 2}`;
    ExistingNodeIndex[i].classList.add("appearing-animation");
  }

  newNodeIndex.textContent = `Node ${state.targetPosition}`;
  newNodeIndex.classList.add("appearing-animation");
}
//function to keep the changes in the linked list deletion
function commitInsertion() {
  state.array.splice(state.targetPosition - 1, 0, state.targetValue);
  state.size = state.array.length;
  const oldNewNode = document.querySelector(".new-node");
  if (oldNewNode) oldNewNode.remove();
  renderLinkedList(state.array);
  state.isAnimating = false;
  resetOperation();
}
//fuction to keep the changes in the linked list after deletion
function commitDeletion() {
  const existingNode = document.querySelectorAll(".node-wrapper");
  const targetNode = existingNode[state.targetPosition - 1];
  targetNode.remove();
  state.array.splice(state.targetPosition - 1, 1);
  state.size = state.array.length;
  renderLinkedList(state.array);
  state.isAnimating = false;
  resetOperation();
}
//deletion
function createTempPointerForDeletion() {
  if (state.isAnimating) return;
  if (
    !Number.isInteger(state.targetPosition) ||
    state.targetPosition < 1 ||
    state.targetPosition > state.size
  ) {
    alert(`Position must be between 1 and ${state.size}`);
    return;
  }
  state.isAnimating = true;
  resetVisualStateInsertion();
  const existingListNodes = document.querySelectorAll(".node-wrapper");
  const nullNode = document.querySelector(".null-node");
  const tempPointer = document.createElement("div");
  tempPointer.classList.add("node-wrapper", "new-node");
  if (
    state.operation == `Deletion at the beginning` ||
    state.operation == `Deletion at the middle` ||
    state.operation == `Deletion at the end`
  ) {
    const forBeginningDeletion = existingListNodes[state.targetPosition];
    const listNode = document.createElement("div");
    listNode.classList.add("list-node");
    const nodeData = document.createElement("div");
    nodeData.classList.add("node-data");
    nodeData.textContent = "TP";
    const indexData = document.createElement("div");
    indexData.classList.add("node-index");
    indexData.textContent = `Temporay pointer`;
    listNode.appendChild(nodeData);
    tempPointer.append(listNode);
    dom.LinkedListTrack.appendChild(tempPointer);
    const containerRect = dom.LinkedListTrack.getBoundingClientRect();
    const secondNodeRect =
      state.targetPosition > state.size - 1
        ? nullNode.getBoundingClientRect()
        : forBeginningDeletion.getBoundingClientRect();

    const leftPos = secondNodeRect.left - containerRect.left;
    const topPos =
      state.targetPosition > state.size - 1
        ? secondNodeRect.top - containerRect.top + secondNodeRect.height + 50
        : secondNodeRect.top - containerRect.top + secondNodeRect.height + 10;
    tempPointer.style.left = `${leftPos}px`;
    tempPointer.style.top = `${topPos}px`;
    connectTempArrow();
  }
}
//fucntion to create temp pointer arrow
async function connectTempArrow() {
  const existingNode = document.querySelectorAll(
    ".node-wrapper:not(.new-node)",
  );
  const firstNode = existingNode[state.targetPosition - 1];
  const tempNode = document.querySelector(".new-node");
  const pointerLayer = document.querySelector(".pointer-layer");
  const tempNodeRect = tempNode.getBoundingClientRect();
  const svgRect = pointerLayer.getBoundingClientRect();
  const firstNodeRect = firstNode.getBoundingClientRect();

  const startX = tempNodeRect.left - svgRect.left;
  const startY = tempNodeRect.top + tempNodeRect.height / 2 - svgRect.top;

  const firstEndX = firstNodeRect.left + firstNodeRect.width / 2 - svgRect.left;
  const firstEndY = startY;
  const secondEndY = firstNodeRect.bottom - svgRect.top;

  const id = `pointer-temp`;

  let pointer = document.getElementById(id);
  // create svg if not created already
  if (!pointer) {
    pointer = document.createElementNS("http://www.w3.org/2000/svg", "path");

    pointer.setAttribute("id", id);
    pointer.setAttribute("stroke", "currentColor");
    pointer.setAttribute("stroke-width", "2");
    pointer.setAttribute("fill", "none");
    pointer.setAttribute("marker-end", "url(#list-arrowhead)");

    pointerLayer.appendChild(pointer);
  }
  const targetIndex = state.targetPosition - 1;
  const prevIndex = targetIndex - 1;

  if (targetIndex === 0) {
  // Deletion at the beginning: highlight the first node (HEAD)
   await highlightNode(0, "active", true);
    } else {
  // Deletion at the middle or end: traverse and stop at the previous (second-to-last for end) node
   for (let i = 0; i <= prevIndex; i++) {
    const isPrev = i === prevIndex;
    await highlightNode(i, "active", isPrev);
  }
}
  // connect
  pointer.setAttribute(
    "d",
    `M ${startX} ${startY} L ${firstEndX} ${firstEndY} L ${firstEndX} ${secondEndY}  `,
  );
  await animatePointer("temp", "active");
  if (
    state.operation === `Deletion at the beginning` ||
    state.targetPosition === 1
  ) {
    atBeginningDeletion();
  }
  if (
    state.operation === `Deletion at the middle` ||
    state.operation === `Deletion at the end`
  ) {
    atTheMiddleDeletion();
  }
}
//function deletion at the middle
async function atTheMiddleDeletion() {
  const existingNodes = document.querySelectorAll(".node-wrapper");
  const nullNode = document.querySelector(".null-node");
  const targetNextNode =
    state.targetPosition > state.size - 1
      ? nullNode
      : existingNodes[state.targetPosition];
  const prevPointer = document.getElementById(
    `pointer-${state.targetPosition - 2}`,
  );
  if (!prevPointer || !targetNextNode) return;
  updateCurvePath(prevPointer, targetNextNode);
  const index = state.targetPosition - 2;
  await animatePointer(index, "active");
  await deletionNode(existingNodes);
  animateMovingLeft();
  updatePrevArrow(prevPointer, targetNextNode);
}
function updateCurvePath(prevPointer, targetNextNode) {
  const d = prevPointer.getAttribute("d");
  const match = d.match(/M\s*([-\d.]+)\s+([-\d.]+)/);
  if (!match) return;
  const startX = parseFloat(match[1]);
  const startY = parseFloat(match[2]);

  const trackRect = dom.LinkedListTrack.getBoundingClientRect();
  const targetNodeRect = targetNextNode.getBoundingClientRect();

  const endX = targetNodeRect.left - trackRect.left;
  const endY = targetNodeRect.top - trackRect.top - 4;

  const controlX = (startX + endX) / 2;
  const controlY = Math.min(startY, endY) - 65;

  prevPointer.setAttribute(
    "d",
    `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`,
  );
}
//function to keep updating the next arrow
function updatePrevArrow(prevPointer, targetNextNode) {
  let tracking = true;
  targetNextNode.addEventListener(
    "animationend",
    () => {
      tracking = false;
      updateCurvePath(prevPointer, targetNextNode);
    },
    { once: true },
  );

  function frame() {
    updateCurvePath(prevPointer, targetNextNode);
    if (tracking) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

//fucnction to delete the target Node in deletion in the middle
function deletionNode(existingNodes) {
  const targetNode = existingNodes[state.targetPosition - 1];
  const tempPointer = document.getElementById("pointer-temp");
  const tempNode = document.querySelector(".new-node");
  const targetNextPointer = document.getElementById(
    `pointer-${state.targetPosition - 1}`,
  );
  if (state.operation === `Deletion at the end`) {
    const tailLabel = document.querySelector(".tail-label");
    const existingNodes = document.querySelectorAll(".node-wrapper,.new-node");
    const secondNode = existingNodes[state.size - 2];
    const tailLabelRect = tailLabel.getBoundingClientRect();
    const secondNodeRect = secondNode.getBoundingClientRect();
    const shiftLabelDistance = secondNodeRect.left - tailLabelRect.left;
    tailLabel.style.setProperty("--dx", `${shiftLabelDistance}px`);
    tailLabel.classList.add("moving-left");
    return new Promise((resolve) => {
      tailLabel.addEventListener(
        "animationend",
        () => {
          tailLabel.classList.remove("moving-left");
          secondNode.prepend(tailLabel);
          targetNode.classList.add("disappearing-animation");
          tempPointer.classList.add("disappearing-animation");
          tempNode.classList.add("disappearing-animation");
          targetNextPointer.classList.add("disappearing-animation");
          resolve();
        },
        { once: true },
      );
    });
  }

  targetNode.classList.add("disappearing-animation");
  tempPointer.classList.add("disappearing-animation");
  tempNode.classList.add("disappearing-animation");
  targetNextPointer.classList.add("disappearing-animation");

  return new Promise((resolve) => {
    targetNode.addEventListener(
      "animationend",
      () => {
        resolve();
      },
      { once: true },
    );
  });
}
//fucntion deletion at the beginning
async function atBeginningDeletion() {
  const headLabel = document.querySelector(".head-label");
  const pointerTemp = document.getElementById("pointer-temp");
  const firstNodePointer = document.getElementById("pointer-0");
  const existingNodes = document.querySelectorAll(".node-wrapper,.new-node");
  const secondNode = existingNodes[state.targetPosition];
  const headLabelRect = headLabel.getBoundingClientRect();
  const secondNodeRect = secondNode.getBoundingClientRect();
  const shiftHeadDistance = secondNodeRect.left - headLabelRect.left;
  headLabel.style.setProperty("--dx", `${shiftHeadDistance}px`);
  headLabel.classList.add("moving-right");
  const firstNode = existingNodes[state.targetPosition - 1];
  const tempPointerNode = existingNodes[existingNodes.length - 1];

  await new Promise((resolve) => {
    headLabel.addEventListener(
      "animationend",
      () => {
        headLabel.classList.remove("moving-right");
        secondNode.prepend(headLabel);
        firstNodePointer.classList.add("disappearing-animation");
        firstNode.classList.add("disappearing-animation");
        tempPointerNode.classList.add("disappearing-animation");
        pointerTemp.classList.add("disappearing-animation");
        firstNodePointer.remove();
        resolve();
      },
      { once: true },
    );
  });
  animateMovingLeft();
}
//fucntion to shift element  to left for deletion
function animateMovingLeft() {
  const item = document.querySelectorAll(
    ".node-wrapper:not(.new-node), .null-node",
  );
  const lastNode = item[item.length - 1];
  const secondLastNode = item[item.length - 2];
  const firstRect = secondLastNode.getBoundingClientRect();
  const secondRect = lastNode.getBoundingClientRect();
  state.shiftDistance = -(secondRect.left - firstRect.left);
  for (let i = state.targetPosition; i <= item.length - 1; i++) {
    item[i].style.setProperty("--dx", `${state.shiftDistance}px`);
    item[i].classList.add("moving-left");
  }
  for (let i = state.targetPosition; i < item.length - 1; i++) {
    const pointer = document.getElementById(`pointer-${i}`);
    pointer.style.setProperty("--dx", `${state.shiftDistance}px`);
    pointer.classList.add("moving-left");
  }
  lastNode.addEventListener("animationend", () => {
    setTimeout(() => {
      commitDeletion();
    }, 1500);
  });
}

//nodes connect garney function
function connectNodes(fromIndex, toIndex, pointToBottom = false) {
  const nodes = document.querySelectorAll(".list-node, .null-node");
  const pointerLayer = document.querySelector(".pointer-layer");
  // Calculate coords of node index
  const firstNode = nodes[fromIndex].getBoundingClientRect();
  const secondNode = nodes[toIndex].getBoundingClientRect();
  const svgRect = pointerLayer.getBoundingClientRect();

  const startX = firstNode.right - svgRect.left;
  const startY = firstNode.top + firstNode.height / 2 - svgRect.top;
  const endX = pointToBottom
    ? secondNode.left + secondNode.width / 2 - svgRect.left
    : secondNode.left - svgRect.left;
  const endY = pointToBottom
    ? secondNode.bottom - svgRect.top
    : secondNode.top + secondNode.height / 2 - svgRect.top;

  const id = `pointer-${fromIndex}`;

  let pointer = document.getElementById(id);
  // create svg if not created already
  if (!pointer) {
    pointer = document.createElementNS("http://www.w3.org/2000/svg", "path");

    pointer.setAttribute("id", id);
    pointer.setAttribute("stroke", "currentColor");
    pointer.setAttribute("stroke-width", "2");
    pointer.setAttribute("fill", "none");
    pointer.setAttribute("marker-end", "url(#list-arrowhead)");

    pointerLayer.appendChild(pointer);
  }

  // connect
  pointer.setAttribute("d", `M ${startX} ${startY} L ${endX} ${endY}`);

  return pointer;
}

function highlightNode(index, stateClass,keepActive=false) {
  // Only select original list nodes so new-node doesn't skew indices
  const nodes = document.querySelectorAll(
    ".node-wrapper:not(.new-node) .list-node",
  );
  const node = nodes[index];
  if (!node) return Promise.resolve();

  node.classList.remove("active", "success", "delete");
  // Force reflow so re-triggering the same animation works
  void node.offsetWidth;
  node.classList.add(stateClass);

  return new Promise((resolve) => {
    node.addEventListener(
      "animationend",
      () => {
        if(!keepActive)
        {
          node.classList.remove(stateClass);
        }
        resolve();
      },
      { once: true },
    );
  });
}

function highlightRemove(index) {
  const nodes = document.querySelectorAll(".list-node");
  const node = nodes[index];
  if (!node) return;

  node.classList.remove("active", "success", "delete");
}

function highlightPointer(index, state) {
  const pointer = document.getElementById(`pointer-${index}`);
  if (!pointer) return;
  pointer.classList.remove("active", "success", "delete");
  pointer.classList.add(state);
}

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
function resetOperation() {
  state.operation = "";
  state.targetPosition = 0;
  state.targetValue = 0;

  dom.playBackDiv.querySelector(".ready-msg")?.remove();

  document.querySelector(".information-div").textContent = "";
}
//event handler
function handleApply() {
  if (state.isAnimating) return;

  const validLinkedList = parsedLinkedListInputs();

  if (!validLinkedList) return;

  state.array = validLinkedList;
  state.size = state.array.length;
  state.applyButton = true;

  renderLinkedList(state.array);
  resetOperation();
}

function handleExecute() {
  if (state.isAnimating) return;
  if (state.applyButton === false) {
    alert("Click apply linked list first.");
    return;
    }
    //validation
  resetOperation();
  const operation = dom.selectOperation.value;
  if (operation.startsWith("insertion")) {
    if (!validateField(dom.valueInput, validateInteger)) {
      return;
    }
  }
  if (operation.startsWith("deletion") && state.size === 0) {
    alert("The linked list is empty.");
    return;
  }
  if (operation === "insertion-at-any" || operation === "deletion-middle") {
    if (!validateField(dom.positionInput, validatePositiveInteger)) {
      return;
    }
    const position = Number(dom.positionInput.value);
    const maxPosition =
      operation === "insertion-at-any" ? state.size + 1 : state.size;
    if (position > maxPosition) {
      setInputError(
        dom.positionInput,
        `Position must be between 1 and ${maxPosition}.`,
      );
      return;
    }
  }
  state.operation = dom.selectOperation.value;
  state.targetPosition = parseInt(dom.positionInput.value, 10);
  state.targetValue = parseInt(dom.valueInput.value, 10);
  showReadyMessage();
  if (state.operation === "insertion-end") {
    state.targetPosition = state.size + 1;
    state.operation = `Insertion at the end`;
    renderOperationInfo();
  }
  if (state.operation === "insertion-beginning") {
    state.targetPosition = 1;
    state.operation = `Insertion at the beginning`;
    renderOperationInfo();
  }

  if (state.operation === "insertion-at-any") {
    state.operation = `Insertion at any position`;
    renderOperationInfo();
  }
  if (state.operation === "deletion-beginning") {
    state.targetPosition = 1;
    state.operation = `Deletion at the beginning`;
    renderOperationInfo();
  }
  if (state.operation === `deletion-middle`) {
    state.operation = `Deletion at the middle`;
    renderOperationInfo();
  }
  if (state.operation === `deletion-end`) {
    state.operation = `Deletion at the end`;
    state.targetPosition = state.size;
    renderOperationInfo();
  }
}
function handlePlay() {
  if (
    state.operation == `Insertion at the beginning` ||
    state.operation == `Insertion at the end` ||
    state.operation == `Insertion at any position`
  ) {
    createNewNodeForInsertion();
  }
  if (
    state.operation === `Deletion at the beginning` ||
    state.operation === `Deletion at the middle` ||
    state.operation === `Deletion at the end`
  ) {
    createTempPointerForDeletion();
  }
}
//event listener
dom.applyBtn.addEventListener("click", handleApply);
dom.playBtn.addEventListener("click", handlePlay);
dom.executeBtn.addEventListener("click", handleExecute);
dom.randomBtn.addEventListener("click", handleRandom);
