const farmerForm = document.getElementById('farmer-form');
const submitBtn = document.getElementById('submit-btn');
const message = document.getElementById('message');

const farmers = [
  { name: 'John Doe', phone: '1234567890', farmArea: '10 acres', email: 'john@example.com', password: 'password123' },
];

farmerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const farmArea = document.getElementById('farm-area').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const existingFarmer = farmers.find((farmer) => farmer.email === email);

  if (existingFarmer) {
    if (existingFarmer.password === password) {
      message.textContent = 'Login successful!';
    } else {
      message.textContent = 'Invalid password. Please try again.';
    }
  } else {
    const newFarmer = { name, phone, farmArea, email, password };
    farmers.push(newFarmer);
    message.textContent = 'Registration successful!';
  }
});
