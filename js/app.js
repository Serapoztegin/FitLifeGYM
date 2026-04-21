const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const userInfo = document.getElementById("userInfo");
const logoutBtn = document.getElementById("logoutBtn");
const packageButtons = document.querySelectorAll(".select-package");
const packageMessage = document.getElementById("packageMessage");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const membership = document.getElementById("membership").value;
        const registerMessage = document.getElementById("registerMessage");

        if (fullName === "" || email === "" || password === "" || membership === "") {
            registerMessage.textContent = "Please fill in all fields.";
            registerMessage.style.color = "red";
            return;
        }

        const user = {
            fullName: fullName,
            email: email,
            password: password,
            membership: membership
        };

        localStorage.setItem("gymUser", JSON.stringify(user));

        registerMessage.textContent = "Registration successful! You can now log in.";
        registerMessage.style.color = "green";

        registerForm.reset();
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const loginEmail = document.getElementById("loginEmail").value.trim();
        const loginPassword = document.getElementById("loginPassword").value.trim();
        const loginMessage = document.getElementById("loginMessage");

        const savedUser = JSON.parse(localStorage.getItem("gymUser"));

        if (!savedUser) {
            loginMessage.textContent = "No user found. Please register first.";
            loginMessage.style.color = "red";
            return;
        }

        if (loginEmail === savedUser.email && loginPassword === savedUser.password) {
            loginMessage.textContent = "Login successful!";
            loginMessage.style.color = "green";

            localStorage.setItem("isLoggedIn", "true");

            setTimeout(function () {
                window.location.href = "dashboard.html";
            }, 1000);
        } else {
            loginMessage.textContent = "Incorrect email or password.";
            loginMessage.style.color = "red";
        }
    });
}

if (userInfo) {
    const savedUser = JSON.parse(localStorage.getItem("gymUser"));
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (savedUser && isLoggedIn === "true") {
        userInfo.innerHTML = `
            <p><strong>Full Name:</strong> ${savedUser.fullName}</p>
            <p><strong>Email:</strong> ${savedUser.email}</p>
            <p><strong>Membership:</strong> ${savedUser.membership}</p>
        `;
    } else {
        window.location.href = "login.html";
    }
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("isLoggedIn");
        window.location.href = "login.html";
    });
}

if (packageButtons.length > 0) {
    packageButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedPackage = this.getAttribute("data-package");
            const savedUser = JSON.parse(localStorage.getItem("gymUser"));

            if (!savedUser) {
                packageMessage.textContent = "Please register first before selecting a package.";
                packageMessage.style.color = "red";
                return;
            }

            savedUser.membership = selectedPackage;
            localStorage.setItem("gymUser", JSON.stringify(savedUser));

            packageMessage.textContent = selectedPackage + " package selected successfully!";
            packageMessage.style.color = "green";
        });
    });
}