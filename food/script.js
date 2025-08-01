// script.js

document.addEventListener("DOMContentLoaded", () => {
    // Access the Login button
    const loginButton = document.querySelector('.login-button');
    let isLoggedIn = false; // Track login status

    if (loginButton) {
        loginButton.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default form submission

            const username = document.querySelector('.name-input').value;
            const password = document.querySelector('.password-input').value;

            // Simulate a simple login check
            const validUsername = "udith yashica"; // Example username
            const validPassword = "password321"; // Example password

            if (username === validUsername && password === validPassword) {
                console.log(`Login successful for ${username}`);
                isLoggedIn = true; // Set login status to true
                alert(`Welcome, ${username}!`);
            } else {
                console.log("Login failed");
                alert("Invalid username or password. Please try again.");
            }
        });
    }

    // Access all "Order Now" buttons
    const orderButtons = document.querySelectorAll('.order.now-button');

    orderButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Check if user is logged in before processing order
            if (!isLoggedIn) {
                alert("You must be logged in to place an order.");
                return; // Exit the function if not logged in
            }

            const menuItem = event.target.closest('.menu-item');
            
            // Ensure that the menu item is found
            if (menuItem) {
                const itemName = menuItem.getAttribute('data-name');
                const itemPrice = menuItem.getAttribute('data-price');

                // Log the order information to the console
                console.log(`Order now clicked for ${itemName} priced at ${itemPrice}`);

                // Display a message to the user without the dollar sign
                alert(`You are buying ${itemName} for ${itemPrice}.`);
                
                // Add your order logic here (e.g., updating a cart, etc.)
            } else {
                console.error('Menu item not found!');
            }
        });
    });
});

document.querySelectorAll('.order').forEach(button => {
    button.addEventListener('click', function() {
        const menuItem = this.closest('.menu-item');
        const itemName = menuItem.getAttribute('data-name');
        const itemPrice = menuItem.getAttribute('data-price');

        // Show the modal and populate order details
        document.getElementById('orderItem').innerText = `Item: ${itemName}`;
        document.getElementById('orderPrice').innerText = `Price: ₹ ${itemPrice}`;
        document.getElementById('orderModal').style.display = "block";
    });
});
document.getElementById('makePaymentButton').onclick = function() {
    document.getElementById('paymentOptions').style.display = "block";
};

// Confirm Order button functionality
document.getElementById('confirmOrderButton').onclick = function() {
    const selectedPaymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    if (!selectedPaymentMethod) {
        alert('Please select a payment method.');
        return;
    }

    // Display order placed message
    alert(`Order placed successfully!\nItem: ${document.getElementById('orderItem').innerText}\nPayment Method: ${selectedPaymentMethod.value}`);
    document.getElementById('orderModal').style.display = "none"; // Close modal
};

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('orderModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
};