function togglePopup() {
    const popup = document.getElementById('model-popup');
    popup.style.display = (popup.style.display === 'flex') ? 'none' : 'flex';
}
function selectModel(mode) {
    togglePopup(); // Close the first pop-up (Fast/Pro selector)

    if (mode === 'Pro') {
        // Open payment option instead of switching immediately
        document.getElementById('payment-popup').style.display = 'flex';
    } else {
        // Switch to Fast immediately
        updateInterface(mode);
    }
}

function closePayment() {
    document.getElementById('payment-popup').style.display = 'none';
}

function confirmPayment() {
    // In a real app, you'd connect to Stripe or PayPal here
    alert("Payment Successful! Pro unlocked.");
    closePayment();
    updateInterface('Pro');
}

function updateInterface(mode) {
    const chip = document.getElementById('current-mode');
    const chipContainer = document.getElementById('model-chip');
    
    chip.innerText = mode;
    
    if(mode === 'Pro') {
        chipContainer.style.borderColor = '#881ae8';
        chipContainer.style.color = '#881ae8';
    } else {
        chipContainer.style.borderColor = '#ccc';
        chipContainer.style.color = '#555';
    }
}
function saveUserData() {
    const userValue = document.getElementById('Username').value;
    const emailValue = document.getElementById('email').value;
    
    // Save to LocalStorage so the Profile page can see it
    localStorage.setItem('username', userValue);
    localStorage.setItem('email', emailValue);
}
function login() {
    const userValue = document.getElementById('Username').value;
    const emailValue = document.getElementById('email').value;
    
    localStorage.setItem('Username', userValue);
    localStorage.setItem('email', emailValue);
    
    window.location.href = 'profile.html';
}
