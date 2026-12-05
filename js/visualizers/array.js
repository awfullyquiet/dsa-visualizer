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
const array_apply_button=document.querySelector('.apply-array.btn');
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
   const arrayInputs=document.getElementById('input-values').value.trim();
   //checking if user had inserted the elements
   if(!arrayInputs)
   {
    alert("please enter the elements.")
    return;
   }
   const array_track=document.querySelector('.array-track');
   array_track.querySelectorAll('.array-item').forEach(item=>item.remove());
   for(let i =0;i<arraySize;i++)
   {
     const array_item=document.createElement('div');
     array_item.classList.add('array-item');
     const array_value=document.createElement('div');
     array_value.classList.add('array-value');
     const array_index=document.createElement('div');
     array_index.classList.add('array-index');
     array_item.appendChild(array_value);
     array_item.appendChild(array_index);
     array_track.appendChild(array_item);
    
   }
   
   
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

