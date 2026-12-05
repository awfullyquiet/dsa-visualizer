//regex for array, linklist, queue input values in format (10,20,30,40)

const input = document.getElementById('input-values');
const errorMsg = document.getElementById('errorMsg');

function setError(message) {
  errorMsg.textContent = message;
  input.classList.add('input-error');
  input.setAttribute('aria-invalid', 'true');
}

function clearError() {
  errorMsg.textContent = '';
  input.classList.remove('input-error');
  input.removeAttribute('aria-invalid');
}

input.addEventListener('input', function () {
  this.value = this.value
    .replace(/[^0-9,-]/g, '')
    .replace(/,+/g, ',')
    .replace(/-+/g, '-')
    .replace(/^,/, '')
    .replace(/(?<!^|,)-/g, '');

  clearError();
});

input.addEventListener('blur', function () {
  const val = this.value.trim();
  if (val === '') return;

  const pattern = /^(0|-?[1-9][0-9]*)(,(0|-?[1-9][0-9]*))*$/;

  if (!pattern.test(val)) {
    
    if (/,$/.test(val)) {
      setError('Remove the trailing comma at the end (e.g., 10,-20).');
    } else if (/-$/.test(val) || /-,/.test(val)) {
      setError('A minus sign must be followed by a number (e.g., -20).');
    } else if (/(^|,)-?0[0-9]+/.test(val)) {
      setError('Remove leading zeros from numbers (use 5 instead of 05).');
    } else {
      setError('Format must be whole numbers separated by commas (e.g., 10,-20,30).');
    }
  }
});

//regex for array, linked list , queue size input format
const dataSize = document.getElementById("data-size");
dataSize.addEventListener("input", function () {
  this.value = this.value.replace(/[^1-9]/g, "");
});

//regex for index input format
const indexInput = document.getElementById("index-input");
indexInput.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});

