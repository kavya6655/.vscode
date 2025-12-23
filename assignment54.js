const username = document.getElementById('username').value;
if (username.length < 6 || username.length > 12 || /\s/.test(username)) {
  alert('Username must be 6-12 characters long and contain no spaces.');
  event.preventDefault();
}
