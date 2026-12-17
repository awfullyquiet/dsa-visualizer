//state
const state = {
  array: [],
  targetIndex: 0,
  targetValue: 0,
  size: 0,
  operation: "",
  applyButton: false,
  currentSize: 0,
  isAnimating: false,
};
const predefinedArrays = {
  sorted: [10, 20, 30, 40, 50],
  "rev-sorted": [50, 40, 30, 20, 10],
  unsorted: [30, 10, 50, 20, 40],
};
// object to store all the dom references ,inputs and buttons
const dom = {
  displayCard: document.querySelector(".display.card"),
  arrayContainer: document.querySelector(".array-container"),
  arrayTrack: document.querySelector(".array-track"),
  playBackDiv: document.querySelector(".playback"),
  //inputs
  sizeInput: document.getElementById("data-size"),
  valuesInput: document.getElementById("input-values"),
  indexInput: document.getElementById("index-input"),
  valueInput: document.getElementById("value-input"),
  selectOperation: document.getElementById("operation-menu"),
  arrow: document.getElementById("movement-pointer"),
  presetInput: document.getElementById("pre-input"),
  //buttons
  applyBtn: document.querySelector(".apply-array"),
  randomBtn: document.querySelectorAll(".btn:not(.apply-array)")[0],
  executeBtn: document.querySelectorAll(".btn:not(.apply-array)")[1],
  playBtn: document.querySelector(".play-btn"),
};

//visual effects(arrows)
function moveArrow(fromIndex, toIndex) {

    const elements =
        dom.arrayTrack.querySelectorAll(".array-value");

    const fromElement = elements[fromIndex];
    const toElement = elements[toIndex];

    const svg = dom.arrow.ownerSVGElement;

    if (!fromElement || !toElement || !svg) {
        vanishArrow();
        return;
    }

    const fromRect = fromElement.getBoundingClientRect();
    const toRect = toElement.getBoundingClientRect();
    const svgRect = svg.getBoundingClientRect();

    const startX =
        fromRect.left + fromRect.width / 2 - svgRect.left;

    const endX =
        toRect.left + toRect.width / 2 - svgRect.left;

    const startY =
        fromRect.top - svgRect.top - 8;

    const endY =
        toRect.top - svgRect.top - 8;

    const controlX = (startX + endX) / 2;

    const controlY = Math.min(startY, endY) - 45;

    dom.arrow.setAttribute(
        "d",
        `M ${startX} ${startY}
         Q ${controlX} ${controlY}
           ${endX} ${endY}`
    );
}

function vanishArrow() {
  dom.arrow.setAttribute("d", "");
}

function highlightElement(index, state) {
  const elements = document.querySelectorAll(".array-value");

  const element = elements[index];

  if (!element) return;

  element.classList.remove("active", "success", "delete");

  element.classList.add(state);
}
//function to validate input and parsing the value
function parseArrayInputs() {
  // Validate input fields
  const valid = validateFields([
    {
      element: dom.sizeInput,
      validator: validateSize,
    },
    {
      element: dom.valuesInput,
      validator: validateValues,
    },
  ]);

  if (!valid) return null;

  // Convert inputs
  const size = Number(dom.sizeInput.value);

  const parsedInputs = dom.valuesInput.value
    .split(",")
    .map((value) => Number(value.trim()));

  const capacityError = validateCapacity(size, parsedInputs.length);

  if (capacityError) {
    setInputError(dom.valuesInput, capacityError);
    return null;
  }

  state.size = size;
  state.currentSize = parsedInputs.length;

  return parsedInputs;
}

//function to track the current number of elements
function trackCurrentElement(noOfElement) {
  let count = 0;
  for (let i = 0; i < noOfElement.length; i++) {
    count++;
  }
  state.currentSize = count;
}
//dom manipulation
function renderArray(arr) {
  dom.arrayTrack
    .querySelectorAll(".array-item")
    .forEach((item) => item.remove());
  for (let i = 0; i < state.size; i++) {
    const item = document.createElement("div");
    item.classList.add("array-item");

    const valueDiv = document.createElement("div");
    const valueSpan = document.createElement("span");
    valueSpan.classList.add("value-span");
    valueDiv.classList.add("array-value");
    valueDiv.appendChild(valueSpan);
    valueSpan.textContent = arr[i];

    const indexDiv = document.createElement("div");
    indexDiv.classList.add("array-index");
    indexDiv.textContent = i;

    item.append(valueDiv, indexDiv);
    dom.arrayTrack.appendChild(item);
  }
  state.applyButton = true;
}
//function to generate random inputs for array and size
function randomInput() {
  let randomArray = [];
  const randomSize = Math.floor(Math.random() * 5) + 5;
  state.size = randomSize;
  const randomSpaces = Math.floor(Math.random() * 3) + 2;
  for (let i = 0; i < randomSize - randomSpaces; i++) {
    randomArray[i] = Math.floor(Math.random() * 100) + 1;
  }
  trackCurrentElement(randomArray);
  return randomArray;
}

function renderOperationInfo(index, value, operation) {
  const existing_info = dom.displayCard.querySelector(".info-div");
  if (existing_info) existing_info.remove();
  const arrayIndexValueInfo = document.createElement("div");
  arrayIndexValueInfo.classList.add("info-div");
  const spanIndex = document.createElement("span");
  const spanValue = document.createElement("span");
  const spanOperation = document.createElement("span");
  spanIndex.textContent = `The target index is: ${index}`;
  if (operation != "deletion") {
    spanValue.textContent = `The value is: ${value}`;
  }
  spanOperation.textContent = `The operation is: ${operation}`;
  const spanActiveSize = document.createElement("span");
  spanActiveSize.textContent = `The current active size: ${state.currentSize}`;
  arrayIndexValueInfo.append(
    spanIndex,
    spanValue,
    spanOperation,
    spanActiveSize,
  );
  dom.displayCard.appendChild(arrayIndexValueInfo);
}

function showReadyMessage() {
  if (dom.playBackDiv.querySelector(".ready-msg")) return;

  const readyDiv = document.createElement("div");
  readyDiv.classList.add("ready-msg");
  readyDiv.innerHTML = `<span> You can now play the button.</span>`;
  dom.playBackDiv.appendChild(readyDiv);
}

function highlightRemove(index) {
  const elements = document.querySelectorAll(".array-value");
  const element = elements[index];
  element.classList.remove("active", "success", "delete");
}
//function to lock animation functions
function setAnimationLock(locked) {
  state.isAnimating = locked;

  dom.applyBtn.disabled = locked;
  dom.randomBtn.disabled = locked;
  dom.executeBtn.disabled = locked;
    dom.playBtn.disabled = locked;
    dom.presetInput.disabled = locked;
}
function waitForAnimation(element, timeout = 2500) {
    return new Promise((resolve) => {

        const finish = () => {
            clearTimeout(timer);

            element.removeEventListener(
                "animationend", finish
            );

            element.removeEventListener(
                "animationcancel", finish
            );

            resolve();
        };

        const timer = setTimeout(finish, timeout);

        element.addEventListener(
            "animationend", finish
        );

        element.addEventListener(
            "animationcancel", finish
        );
    });
}
function resetOperation() {
    state.operation = "";
    state.targetIndex = null;
    state.targetValue = null;

    dom.playBackDiv
        .querySelector(".ready-msg")?.remove();

    dom.displayCard
        .querySelector(".info-div")?.remove();

    vanishArrow();
}
//event handlers
function handleApplyArray() {
    if (state.isAnimating) return;

    const validArray = parseArrayInputs();

    if (!validArray) return;

    resetOperation();

    state.array = validArray;
    renderArray(state.array);
}
function handleMessages() {
  if (state.isAnimating) return;
  // Reset any previously prepared operation
  state.operation = "";
  dom.playBackDiv.querySelector(".ready-msg")?.remove();
  dom.displayCard.querySelector(".info-div")?.remove();

  // Check whether an array has been applied
  if (!state.applyButton) {
    alert("Click apply array first.");
    return;
  }

  const operation = dom.selectOperation.value;

  // Validate index format
  if (!validateField(dom.indexInput, validateIndexFormat)) {
    return;
  }

  const index = Number(dom.indexInput.value);

  let value = null;

  // INSERTION
  if (operation === "insertion") {
    // Validate insertion value
    if (!validateField(dom.valueInput, validateInteger)) {
      return;
    }

    value = Number(dom.valueInput.value);

    // Validate insertion index
    const indexError = validateInsertionIndex(index, state.currentSize);

    if (indexError) {
      setInputError(dom.indexInput, indexError);
      return;
    }

    // Check available capacity
    const capacityError = validateNotFull(state.size, state.currentSize);

    if (capacityError) {
      alert(capacityError);
      return;
    }
  }

  // DELETION
  else if (operation === "deletion") {
    clearInputError(dom.valueInput);

    // Check whether the array is empty
    const emptyError = validateNotEmpty(state.currentSize);

    if (emptyError) {
      alert(emptyError);
      return;
    }

    // Validate deletion index
    const indexError = validateDeletionIndex(index, state.currentSize);

    if (indexError) {
      setInputError(dom.indexInput, indexError);
      return;
    }
  }

  // Invalid or unsupported operation
  else {
    alert("Please select a valid operation.");
    return;
  }

  // Update state only after successful validation
  state.operation = operation;
  state.targetIndex = index;
  state.targetValue = value;

  // Display operation information
  renderOperationInfo(index, value, operation);

  // Allow user to proceed with playback
  showReadyMessage();
}
async function handleAndselectOperation() {
  // Prevent overlapping animations
  if (state.isAnimating) return;

  // Ensure an operation is prepared
  if (!state.operation) return;

  setAnimationLock(true);

  try {
    if (state.operation === "insertion") {
      await insertionAnimation();
    } else if (state.operation === "deletion") {
      await deletionAnimation();
    }
  } catch (error) {
    console.error("Animation failed:", error);
  } finally {
    // Prevent repeated execution
    state.operation = "";

    dom.playBackDiv.querySelector(".ready-msg")?.remove();

    setAnimationLock(false);
  }
}
function handlePredefinedArray() {
  if (state.isAnimating) return;

  const selected = dom.presetInput.value;

  const values = predefinedArrays[selected];

  if (!values) return;

  dom.sizeInput.value = 8;
  dom.valuesInput.value = values.join(",");

  clearInputError(dom.sizeInput);
  clearInputError(dom.valuesInput);
}
function handleRandomBtn() {
    if (state.isAnimating) return;

    resetOperation();

    state.array = randomInput();
    state.currentSize = state.array.length;

    dom.sizeInput.value = state.size;
    dom.valuesInput.value = state.array.join(",");

    clearInputError(dom.sizeInput);
    clearInputError(dom.valuesInput);

    renderArray(state.array);
}
//get last and second last span to animate
function lastAndSecondlastSpanInsertion(currentIndex) {
  const animationSpan = document.querySelectorAll(
    ".array-value span:not(.clone-span)",
  );
  return {
    last: animationSpan[currentIndex],
    secondLast: animationSpan[currentIndex - 1],
  };
}
//get the curent and +1 index for deletion
function lastAndSecondlastSpanDeletion(currentIndex) {
  const animationSpan = document.querySelectorAll(
    ".array-value span:not(.clone-span)",
  );
  return {
    last: animationSpan[currentIndex + 1],
    secondLast: animationSpan[currentIndex],
  };
}
//function to clone span for animating purposes
function cloneSpan(sourceSpan) {
  const cloneSpan = sourceSpan.cloneNode(true);
  cloneSpan.classList.add("clone-span");
  return cloneSpan;
}

//insertion animation
async function insertionAnimation() {
  const spans = document.querySelectorAll(".array-value span:not(.clone-span)");
  const capacityError = validateNotFull(state.size, state.currentSize);

  if (capacityError) {
    alert(capacityError);
    return;
  }
  for (let i = state.currentSize; i > state.targetIndex; i--) {
    const { last, secondLast } = lastAndSecondlastSpanInsertion(i);
    moveArrow(i - 1, i);
    highlightElement(i - 1, "active");
    const clone = cloneSpan(secondLast);
    clone.classList.remove("appearing-animation", "disappearing-animation");
    secondLast.parentElement.appendChild(clone);
    const record_last = last.parentElement.getBoundingClientRect();
    const record_second = secondLast.parentElement.getBoundingClientRect();
    const last_centerX = record_last.left + record_last.width / 2;
    const last_centerY = record_last.top + record_last.height / 2;
    const secondLast_centerX = record_second.left + record_second.width / 2;
    const secondLast_centerY = record_second.top + record_second.height / 2;
    const deltaX = last_centerX - secondLast_centerX;
    const deltaY = last_centerY - secondLast_centerY;
    clone.style.setProperty("--dx", `${deltaX}px`);
    clone.style.setProperty("--dy", `${deltaY}px`);
    clone.classList.add("number-animations");
    last.classList.add("disappearing-animation");
    await waitForAnimation(clone);

last.textContent = secondLast.textContent;

clone.classList.remove("number-animations");

clone.style.removeProperty("--dx");
clone.style.removeProperty("--dy");

last.classList.remove("disappearing-animation");

highlightRemove(i - 1);
highlightElement(i, "success");

clone.remove();
  }
  const updateSpanSize = dom.displayCard.querySelectorAll(".info-div span");
  vanishArrow();
  const targetSpan = spans[state.targetIndex];
  if (targetSpan) {
    targetSpan.textContent = state.targetValue;
    targetSpan.classList.add("appearing-animation");
    state.array.splice(state.targetIndex, 0, state.targetValue);
    state.currentSize = state.array.length;

    updateSpanSize[3].textContent = `The current active size: ${state.currentSize}`;
    highlightElement(state.targetIndex, "success");
    await waitForAnimation(targetSpan);

targetSpan.classList.remove("appearing-animation");
  }
}
//deletion animation
async function deletionAnimation() {
  if (state.currentSize <= 0) {
    alert("The array is empty.");
    return null;
  }
  const spans = document.querySelectorAll(".array-value span:not(.clone-span)");
  for (let i = state.targetIndex; i < state.currentSize - 1; i++) {
    const { last, secondLast } = lastAndSecondlastSpanDeletion(i);
    moveArrow(i + 1, i);
    highlightElement(i + 1, "active");
    const clone = cloneSpan(last);
    last.parentElement.appendChild(clone);
    const record_last = last.getBoundingClientRect();
    const record_second = secondLast.parentElement.getBoundingClientRect();
    const last_centerX = record_last.left + record_last.width / 2;
    const last_centerY = record_last.top + record_last.height / 2;
    const secondLast_centerX = record_second.left + record_second.width / 2;
    const secondLast_centerY = record_second.top + record_second.height / 2;
    const deltaX = secondLast_centerX - last_centerX;
    const deltaY = secondLast_centerY - last_centerY;
    clone.style.setProperty("--dx", `${deltaX}px`);
    clone.style.setProperty("--dy", `${deltaY}px`);
    clone.classList.add("number-animations");
    secondLast.classList.add("disappearing-animation");
    highlightElement(i, "delete");
    await waitForAnimation(clone);

secondLast.textContent = last.textContent;

clone.classList.remove("number-animations");

clone.style.removeProperty("--dx");
clone.style.removeProperty("--dy");

secondLast.classList.remove("disappearing-animation");

highlightRemove(i);
highlightElement(i, "success");

clone.remove();
  }
  vanishArrow();

  // Remove element from the logical array
  state.array.splice(state.targetIndex, 1);

  // Synchronize active size
  state.currentSize = state.array.length;

  // Retain and highlight the residual value
  const afterLast = state.currentSize;

  highlightElement(afterLast, "delete");

  // Update displayed information
  const updateSpanSize = dom.displayCard.querySelectorAll(".info-div span");

  updateSpanSize[3].textContent = `The current active size: ${state.currentSize}`;
}

//event listerner
dom.applyBtn.addEventListener("click", handleApplyArray);
dom.executeBtn.addEventListener("click", handleMessages);
dom.playBtn.addEventListener("click", handleAndselectOperation);
dom.randomBtn.addEventListener("click", handleRandomBtn);
dom.presetInput.addEventListener("change", handlePredefinedArray);
