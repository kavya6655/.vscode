const emailForm = document.getElementById('emailForm');

emailForm.addEventListener('submit', function(event) {
  const email = document.getElementById('email').value.trim();

  // Basic validation for the presence and position of "@" and "."
  const atPosition = email.indexOf('@');
  const dotPosition = email.lastIndexOf('.');

  if (
    atPosition < 1 ||               // "@" should not be at the start or missing
    dotPosition < atPosition + 2 || // "." must be at least 2 chars after "@"
    dotPosition === email.length - 1  // "." should not be the last character
  ) {
    alert('Please enter a valid email address.');
    event.preventDefault();
  }
});
