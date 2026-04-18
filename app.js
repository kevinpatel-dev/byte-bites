const form = document.getElementById('subscription-form');
const modal = document.getElementById('payment-modal');
const closeModalBtn = document.getElementById('close-modal');
const payBtn = document.getElementById('pay-button');

// This triggers only if the form passes all HTML5 validation (required, min/max time)
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Extra manual check for the 5am-11pm time range
    const timeVal = document.getElementById('time').value;
    const hour = parseInt(timeVal.split(':')[0]);
    
    if (hour < 5 || hour >= 23) {
        alert("Please select a delivery time between 5:00 AM and 11:00 PM.");
        return;
    }

    modal.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

payBtn.addEventListener('click', async () => {
    // Collect data
    const customerData = {
        fullName: document.getElementById('name').value,
        age: document.getElementById('age').value,
        weight: document.getElementById('weight').value,
        dietType: document.getElementById('diet').value,
        deliveryTime: document.getElementById('time').value,
        plan: document.getElementById('plan').value,
        timestamp: new Date()
    };

    // Double check that details aren't empty (security layer)
    if(!customerData.fullName || !customerData.age) {
        alert("Please fill in all details before paying.");
        return;
    }

    try {
        payBtn.innerText = "Processing...";
        payBtn.disabled = true;

        await window.addDoc(window.collection(window.db, "subscribers"), customerData);
        
        alert("ByteBites: Success! Your healthy journey begins now.");
        modal.style.display = 'none';
        form.reset();
        
    } catch (error) {
        console.error("Error:", error);
        alert("Database connection failed. Please try again.");
    } finally {
        payBtn.innerText = "Pay Now";
        payBtn.disabled = false;
    }
});