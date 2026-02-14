const switchToSignup = document.getElementById('switch-to-signup');
const switchToLogin = document.getElementById('switch-to-login');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

switchToSignup.addEventListener('click', () => {
  loginForm.classList.add('hidden');
  signupForm.classList.remove('hidden');
});

switchToLogin.addEventListener('click', () => {
  signupForm.classList.add('hidden');
  loginForm.classList.remove('hidden');
});

document.getElementById('signup').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const phone = document.getElementById('signup-phone').value.trim();
  const password = document.getElementById('signup-password').value;

  // Validation
  if (!name || name.length < 2) {
    alert('Please enter a valid name (at least 2 characters)');
    return;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address');
    return;
  }

  if (!phone || phone.length < 10) {
    alert('Please enter a valid phone number (at least 10 digits)');
    return;
  }

  if (!password || password.length < 6) {
    alert('Password must be at least 6 characters');
    return;
  }

  console.log("Signup attempt for:", email);

  try {
    const res = await fetch('http://localhost:8080/api/users/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password })
    });

    const data = await res.json();

    if (res.ok) {
      // Save token and user data
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("loggedInUser", email);
      localStorage.setItem("userName", name);

      alert(data.message || 'Signup successful!');
      window.location.href = "index.html"; // Redirect to main page
    } else {
      alert(data.message || 'Signup failed. Please try again.');
    }
  } catch (err) {
    console.error("Signup error:", err.message);
    alert('Network error. Please check your connection and try again.');
  }
});

document.getElementById('login').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  // Validation
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address');
    return;
  }

  if (!password) {
    alert('Please enter your password');
    return;
  }

  try {
    const res = await fetch('http://localhost:8080/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      // Save authentication data
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("loggedInUser", email);
      localStorage.setItem("userName", data.user.name);

      // Save profile image if exists
      if (data.user.profile_image) {
        localStorage.setItem("profileImage", data.user.profile_image);
      }

      alert(data.message || 'Login successful!');
      window.location.href = "index.html"; // Redirect to main page
    } else {
      alert(data.message || "Invalid credentials. Please try again.");
    }
  } catch (err) {
    console.error('Login error:', err.message);
    alert('Network error. Please check your connection and try again.');
  }
});