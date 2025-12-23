const form = document.getElementById('registerForm');

form.addEventListener('submit', function (event) {
  const password = document.getElementById('password').value;

  if (password.length < 8) {
    alert('Password must be at least 8 characters long.');
    event.preventDefault(); // stop form submission
  }
});
