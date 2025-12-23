const age = Number(document.getElementById('age').value);
if (age < 18 || age > 60 || isNaN(age)) {
  alert('Age must be between 18 and 60.');
  event.preventDefault();
}
