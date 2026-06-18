// Buy Now Page: Handle product details from URL
if (window.location.pathname === '/buy-now.html') {
    const urlParams = new URLSearchParams(window.location.search);
    const productName = urlParams.get('name');
    const productPrice = urlParams.get('price');
    
    document.getElementById('product-name').textContent = productName;
    document.getElementById('product-price').textContent = productPrice;



    // Handle form submission
    document.getElementById('customer-form').addEventListener('submit', function(event) {
        event.preventDefault();

        const customerName = document.getElementById('name').value;
        const customerEmail = document.getElementById('email').value;
        const customerphone = document.getElementById('phone').value;
        const customerAddress = document.getElementById('address').value;

        // Show order confirmation
        document.getElementById('confirmation').style.display = 'block';
        document.getElementById('order-summary').textContent = `Thank you for your purchase,${customerName}. Your order for ${productName} with Rs- ${productPrice} will be shipped to ${customerAddress}.`;

        // Optionally, store order data in localStorage or send it to a server
    });
}

// Get the login form element
const loginForm = document.getElementById('login-form');

// Event listener for the form submission
loginForm.addEventListener('submit', function(event) {
    // Prevent the form from submitting the default way (refreshing the page)
    event.preventDefault();

    // Get the input values for username and password
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple validation: check if username and password are entered
    if (username === "" || password === "") {
        alert("Please fill out both fields.");
        return;
    }

    // Here, you can add further validation for correct credentials.
    // For example, hardcoded username and password check:
    if (username === "user123" && password === "password123") {
        // On successful login, redirect to the homepage (index.html or any other page)
        window.location.href = 'index.html';  // Redirect to the homepage
    } else {
        // If the credentials are incorrect, show an error message
        alert("Invalid username or password. Please try again.");
    }
});


// Get the registration form element
const registrationForm = document.getElementById('registration-form');

// Event listener for form submission
registrationForm.addEventListener('submit', function(event) {
    // Prevent the form from submitting the default way (refreshing the page)
    event.preventDefault();

    // Get values from the form inputs
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const gender = document.querySelector('input[name="gender"]:checked');

    // Simple validation: check if fields are filled out
    if (username === "" || password === "" || !gender) {
        alert("Please fill out all fields: Username, Password, and Gender.");
        return;
    }

    // Successful registration
    alert("Registration successful! Please proceed to login.");

    // Redirect to the login page
    window.location.href = 'login.html';
});

