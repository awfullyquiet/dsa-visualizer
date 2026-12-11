//state
const state={
    array:[],
    targetPostion:0,
    targetValue:0,
    size:0,
    operation:'',
    applyButton:false,
    headExist:false
};
// object to store all the dom references ,inputs and buttons
const dom={
   displayCard:document.querySelector('.display.card'),
   LinkedListContainer:document.querySelector('.linkedlist-container'),
   LinkedListTrack:document.querySelector('.linkedlist-track'),
   playBackDiv:document.querySelector('.playback'),
   //inputs
   sizeInput:document.getElementById('data-size'),
   valuesInput:document.getElementById('input-values'),
   positionInput:document.getElementById('index-input'),
   valueInput:document.getElementById('value-input'),
   selectOperation:document.getElementById('operation-menu'),
   //buttons
   applyBtn:document.querySelector('.apply-linkedlist'),
   randomBtn:document.querySelectorAll('.btn:not(.apply-array)')[0],
   executeBtn:document.querySelectorAll('.btn:not(.apply-array)')[1],
   playBtn:document.querySelector('.play-btn')
};
//validating and parsing the input
function parsedLinkedListInputs()
{   
    const size=parseInt(dom.sizeInput.value,10);
    const rawValues=dom.valuesInput.value;
    if(!rawValues)
    {
        alert("Please enter the elements.");
        return null;
    }
    if(isNaN(size)||size>10||size<1)
    {
        alert("size must be between 1 to 10.");
        return null;
    }
    state.size=size;
    //parsing 
    const parsedInputs=rawValues.split(',').map(values=>parseInt(values,10));
    return parsedInputs;
}
//dom manipulatioin functions
function renderLinkedList(arr)
{   
    const existingNodes=document.querySelectorAll('.node-wrapper');
    existingNodes.forEach(node=>node.remove());
    for(let i=0;i<state.size;i++)
    {
        const nodeWrapper=document.createElement('div');
        nodeWrapper.classList.add('node-wrapper');
        const headLabel=document.createElement('div');
        if(state.headExist===false)
        {
            headLabel.classList.add('head-label');
            headLabel.textContent='HEAD';
            state.headExist=true;
        }
        const listNode=document.createElement('div')
        listNode.classList.add('list-node');
        const nodeData=document.createElement('div');
        nodeData.classList.add('node-data')
        nodeData.textContent=arr[i];
        const nodeNext=document.createElement('div');
        nodeNext.classList.add('node-next')
        nodeNext.textContent='-->'
        const nodeIndex=document.createElement('div');
        nodeIndex.classList.add('nodeIndex');
        nodeIndex.textContent=`Node ${i+1}`;
        dom.LinkedListTrack.appendChild(nodeWrapper);
        nodeWrapper.append(headLabel,listNode,nodeIndex);
        listNode.append(nodeData,nodeNext);
    }
    const nullNode = document.createElement('div');
    nullNode.classList.add('null-node');
    nullNode.textContent='NULL'
    dom.LinkedListTrack.appendChild(nullNode);
    for(let i=0;i<=state.size-1;i++)
    {
        connectNodes(i,i+1);
    }
}
//event handler
function handleApply()
{
    const validLinkedList=parsedLinkedListInputs()
    state.array=validLinkedList;
    renderLinkedList(state.array);
}
//nodes connect garney function
function connectNodes(fromIndex, toIndex) {
    const nodes = document.querySelectorAll(".list-node,.null-node");
    console.log(nodes);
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

//event listener
dom.applyBtn.addEventListener('click',handleApply);