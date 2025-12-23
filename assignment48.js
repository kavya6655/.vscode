const mobile = document.getElementById('mobile').value.trim();
if (!/^\d{10}$/.test(mobile)) {
  alert('Mobile number must be exactly 10 digits.');
  event.preventDefault();
}
