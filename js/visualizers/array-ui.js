<script>
  const input = document.getElementById('input-values');

  input.addEventListener('input', function () {
    // Replace anything that is NOT a digit (0-9) or a comma (,) with an empty string
    this.value = this.value.replace(/[^0-9,]/g, '');
  });
</script>