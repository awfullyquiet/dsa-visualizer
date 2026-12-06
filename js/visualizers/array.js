//state
const state={
    array:[],
    targetIndex:0,
    targetValue:0
};
// object to store all the dom references ,inputs and buttons
const dom={
   displayCard:document.querySelector('.display.card'),
   arrayContainer:document.querySelector('.array-container'),
   arrayTrack:document.querySelector('.array-track'),
   playBackDiv:document.querySelector('.playback'),
   //inputs
   sizeInput:document.getElementById('data-size'),
   valuesInput:document.getElementById('input-values'),
   indexInput:document.getElementById('index-input'),
   valueInput:document.getElementById('value-input'),
   selectOperation:document.getElementById('operation-menu'),
   arrow:document.getElementById("movement-pointer"),
   //buttons
   applyBtn:document.querySelector('.apply-array'),
   randomBtn:document.querySelectorAll('.btn:not(.apply-array)')[0],
   executeBtn:document.querySelectorAll('.btn:not(.apply-array)')[1]
};

//visual effects(arrows)
function moveArrow(fromIndex, toIndex) {
    const startX = 30 + fromIndex * 76;
    const endX = 30 + toIndex * 76;
    const controlX = (startX + endX) / 2;
    dom.arrow.setAttribute("d",`M ${startX} 100 Q ${controlX} 50 ${endX} 100`);
}

function vanishArrow() {
    dom.arrow.setAttribute("d", "")
}


function highlightElement(index, state) {
    const elements = document.querySelectorAll(".array-value");

    const element = elements[index];

    if (!element) return;

    element.classList.remove("active", "success", "delete");

    element.classList.add(state);
}
//function to validate input and parsing the value
function parseArrayInputs()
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
        alert("size must be between 1 to 10.")
    }
    //parsing 
    const parsedInputs=rawValues.split(',').map(values=>parseInt(values,10));
    return parsedInputs;
}

//dom manipulation
function renderArray(arr){

   dom.arrayTrack.querySelectorAll('.array-item').forEach(item=>item.remove());
   const size=parseInt(dom.sizeInput.value,10);
   for(let i = 0; i<size;i++){
        const item=document.createElement('div');
        item.classList.add('array-item');

        const valueDiv=document.createElement('div');
        valueDiv.classList.add('array-value');
        valueDiv.textContent=arr[i];

        const indexDiv=document.createElement('div');
        indexDiv.classList.add('array-index');
        indexDiv.textContent=i;

        item.append(valueDiv,indexDiv);
        dom.arrayTrack.appendChild(item);
   }
}

function renderOperationInfo(index,value)
{   
    console.log("hello")
    const existing_info =dom.displayCard.querySelector('.info-div');
    if(existing_info) existing_info.remove();
    const arrayIndexValueInfo=document.createElement('div');
    arrayIndexValueInfo.classList.add('info-div');
    const spanIndex=document.createElement('span');
    const spanValue=document.createElement('span');
    spanIndex.textContent=`The target index is: ${index}`;
    spanValue.textContent=`The value is: ${value}`;
    
    arrayIndexValueInfo.append(spanIndex,spanValue);
    dom.displayCard.appendChild(arrayIndexValueInfo);
}

function showReadyMessage()
{   
    if(dom.playBackDiv.querySelector('.ready-msg')) return;

    const readyDiv=document.createElement('div');
    readyDiv.classList.add('ready-msg')
    readyDiv.innerHTML=`<span> You can now play the button.</span>`;
    dom.playBackDiv.appendChild(readyDiv);
}

function highlightRemove(index) {
    const elements = document.querySelectorAll(".array-value");
    const element = elements[index];
    element.classList.remove("active", "success", "delete");
} 

//event handlers
function handleApplyArray()
{
    const validArray=parseArrayInputs();
    if(!validArray) return;
    state.array=validArray;
    renderArray(state.array);
}
function handleMessages()
{
    const operation=dom.selectOperation.value;
    console.log(operation)
    state.targetIndex=parseInt(dom.indexInput.value,10);
    state.targetValue=parseInt(dom.valueInput.value,10);
    
    showReadyMessage();
    if(operation==='insertion')
    {
        renderOperationInfo(state.targetIndex,state.targetValue);
    }
     else if(operation==='deletion')
     {
        renderOperationInfo(state.targetIndex,state.targetValue);
     }
}
//event listerner
dom.applyBtn.addEventListener('click',handleApplyArray);
dom.executeBtn.addEventListener('click',handleMessages);