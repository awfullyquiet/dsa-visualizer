 const input = document.getElementById('input-values');
  const errorMsg = document.getElementById('errorMsg');
  input.addEventListener('input', function () {
    this.value = this.value
      .replace(/[^0-9,-]/g, '') 
      .replace(/,+/g, ',')       
      .replace(/-+/g, '-')      
      .replace(/^,/, '');       
    errorMsg.textContent = '';
  });
  input.addEventListener('blur', function () {
    const val = this.value.trim();
    if (val === '') return;
    const pattern = /^(0|-?[1-9][0-9]*)(,(0|-?[1-9][0-9]*))*$/;
    if (!pattern.test(val)) {
      errorMsg.textContent = 'Format must be numbers separated by commas (e.g., 10,-20,30).';
    }
  });


const indexInput = document.getElementById("index-input");
indexInput.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});
const dataSize = document.getElementById("data-size");
dataSize.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});
