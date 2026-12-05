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
//objects to store index and value
const array_info={
    index:0,
    value:0
};
const display_card=document.querySelector('.display.card')
const array_container = document.querySelector('.array-container');
const array_track=document.querySelector('.array-track');
const array_apply_button=document.querySelector('.apply-array');
const [random_button, execute_button]=document.querySelectorAll('.btn:not(.apply-array)')
array_apply_button.addEventListener("click",displayArray);
//a fucntion to display array
function displayArray()
{  
   //taking array size
   const arraySize = parseInt(document.getElementById('data-size').value,10);
   if(arraySize>10)
   {
    alert("Maximun size allowed is 10");
    return;
   }
   //taking array inputs
   const arrayInputs=document.getElementById('input-values').value;
   //split the string when , appers
   const elementStr=arrayInputs.split(',');
   //type conversion from str to int and store in elementInt
   const elementInt=elementStr.map((element)=>
   {
        return parseInt(element,10);
   })
   //checking if user had inserted the elements
   if(!arrayInputs)
   {
    alert("please enter the elements.")
    return;
   }
   array_track.querySelectorAll('.array-item').forEach(item=>item.remove());
   //loop to create array blocks with value inside
   for(let i =0;i<arraySize;i++)
   {
     const array_item=document.createElement('div');
     array_item.classList.add('array-item');
     const array_value=document.createElement('div');
     array_value.classList.add('array-value');
     const array_index=document.createElement('div');
     array_index.classList.add('array-index');
     array_value.textContent=elementInt[i];
     array_item.appendChild(array_value);
     array_index.textContent=i;
     array_item.appendChild(array_index);
     array_track.appendChild(array_item);
    
   }
   
}
execute_button.addEventListener('click',execute);

function execute()
{   
    const selection_operation=document.getElementById('operation-menu').value;
    const index_number =parseInt(document.getElementById('index-input').value,10) ;
    array_info.index=index_number;
    const value_input =parseInt(document.getElementById('value-input').value,10) ;
    array_info.value=value_input;
    const play_black_div = document.querySelector('.playback')
    if(!play_black_div.querySelector('.ready-msg'))
    {
        const ready_to_execute = document.createElement('div');
        ready_to_execute.classList.add('ready-msg')
        const span = document.createElement('span');
        span.textContent='You can now play the button.'
        play_black_div.appendChild(ready_to_execute);
        ready_to_execute.appendChild(span);
    }
  
    if(selection_operation==='insertion')
    {
        insertion();
    }
    else if(selection_operation==='deletion')
    {
        deletion();
    }
}
function insertion()
{
    const existing_info =display_card.querySelector('.info-div');
    if(existing_info)
    {
        existing_info.remove();
    }
    const arrayIndexValue_info=document.createElement('div');
    arrayIndexValue_info.classList.add('info-div');
    const span_index=document.createElement('span');
    const span_value=document.createElement('span');
    span_index.textContent=`The target index is: ${array_info.index}`;
    span_value.textContent=`The value is: ${array_info.value}`;
    arrayIndexValue_info.appendChild(span_index);
    arrayIndexValue_info.appendChild(span_value);
    display_card.appendChild(arrayIndexValue_info);
   
    
    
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

