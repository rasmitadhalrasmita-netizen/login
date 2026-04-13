if (document.getElementById('signupForm')) {
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const pass = document.getElementById('password').value;
        const confirm = document.getElementById('confirm').value;
        const error = document.getElementById('error');

        if (pass.length < 6) {
            error.innerText = "Password must be at least 6 characters";
            error.style.display = "block";
            return;
        }
        if (pass !== confirm) {
            error.innerText = "Passwords do not match";
            error.style.display = "block";
            return;
        }

        const userData = { name, email, pass };
        localStorage.setItem("user", JSON.stringify(userData));
        window.location.href = "index.html";
    });
}
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPass').value;
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (storedUser && storedUser.email === email && storedUser.pass === pass) {
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "home.html";
        } else {
            const err = document.getElementById('loginError');
            err.innerText = "Invalid credentials";
            err.style.display = "block";
        }
    });
}