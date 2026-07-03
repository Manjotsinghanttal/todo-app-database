// CONFIGURATION: Toggle these lines based on where you are testing
const API_BASE_URL = 'http://192.168.31.223:3000'; // Active: Use this for mobile phone testing
// const API_BASE_URL = 'http://localhost:3000';      // Commented out: Use this for local PC-only work


// DOM Element Selectors
const signinView = document.getElementById('signin-view');
const signupView = document.getElementById('signup-view');

const toSignupLink = document.getElementById('to-signup');
const toSigninLink = document.getElementById('to-signin');

const signinForm = document.getElementById('signin-form');
const signupForm = document.getElementById('signup-form');

// Toggle between Sign In and Sign Up screens
toSignupLink.addEventListener('click', (e) => {
  e.preventDefault();
  signinView.classList.add('hidden');
  signupView.classList.remove('hidden');
  signupForm.reset();
  clearErrors();
});

toSigninLink.addEventListener('click', (e) => {
  e.preventDefault();
  signupView.classList.add('hidden');
  signinView.classList.remove('hidden');
  signinForm.reset();
  clearErrors();
});

// Validation Helpers
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearErrors() {
  document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
}

// ========================================================
// Sign In Form submission handler
// ========================================================
signinForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();
  
  const email = document.getElementById('signin-email').value.trim();
  const password = document.getElementById('signin-password').value;
  let isValid = true;
  
  if (!validateEmail(email)) {
    document.getElementById('signin-email-error').style.display = 'block';
    isValid = false;
  }
  if (password.length === 0) {
    document.getElementById('signin-password-error').style.display = 'block';
    isValid = false;
  }

  // STOP execution here if frontend validation failed
  if (!isValid) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/user/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok && data.token) {
      console.log('Signin Successful:', data);
      
      // Save your auth token (JWT) to access protected todo pages
      if (data.token) {
        localStorage.setItem('token', data.token);
      }

      // Redirect to your main todo app dashboard page
      window.location.href = './dashboard.html'; 
    } else {
      // Handles invalid credentials or non-existent users
      alert(data.message || 'Invalid email or password.');
    }

  } catch (error) {
    console.error('Network Error during signin:', error);
    alert('Cannot connect to server. Ensure your backend is running.');
  }
});

// ========================================================
// Sign Up Form submission handler
// ========================================================
signupForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();
  
  const firstName = document.getElementById('signup-first-name').value.trim();
  const lastName = document.getElementById('signup-last-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  let isValid = true;

  if (firstName === '') {
    document.getElementById('signup-name-error').style.display = 'block';
    isValid = false;
  }
  if (lastName === '') {
    document.getElementById('signup-name-error').style.display = 'block';
    isValid = false;
  }
  if (!validateEmail(email)) {
    document.getElementById('signup-email-error').style.display = 'block';
    isValid = false;
  }
  if (password.length < 6) {
    document.getElementById('signup-password-error').style.display = 'block';
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/user/signup`, {
      method: "POST", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName, 
        lastName,
        email,
        password
      })
    });

    const data = await response.json();

    if (response.ok) {
      console.log('Signup Successful:', data);
        signupView.classList.add('hidden');    // Hide the Sign-Up form
        signinView.classList.remove('hidden'); // Show the Sign-In form
        signupForm.reset();                    // Clear the signup inputs
        clearErrors();   
    } else {
      alert(data.message || 'Signup failed. Please try again.');
    }

  } catch (error) {
    console.error('Network Error during signup:', error);
    alert('Cannot connect to server. Ensure your backend is running on port 3000.');
  }
});
