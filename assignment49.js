const name = document.getElementById('name').value.trim();
if (!/^[A-Za-z]+$/.test(name)) {
  alert('Name must contain only letters.');
  event.preventDefault();
}
