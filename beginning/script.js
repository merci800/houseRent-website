// ---------- 1. ELEMENTS ----------
// CHANGE 1: elements are now selected with getElementById.
// Before, the code used regEmail, regName and regPassword directly. That only
// works because browsers create global variables from element ids, which is unreliable.
const registerForm = document.getElementById("registerForm");
const regName = document.getElementById("regName");
const regEmail = document.getElementById("regEmail");
const regPassword = document.getElementById("regPassword");

// ---------- 2. HELPERS ----------
// CHANGE 2: reading users is now a small function with try/catch.
// If localStorage contains broken JSON, JSON.parse would crash the whole script.
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("users")) || [];
    } catch (error) {
        return [];
    }
}

// CHANGE 3: NEW. The password is hashed (SHA-256) before saving.
// Before, it was stored as plain text, so anyone opening DevTools could read it.
async function hashPassword(password) {
    const data = new TextEncoder().encode(password);
    const buffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// ---------- 3. ACTION ----------
// CHANGE 4: the function is now async because hashing returns a Promise.
async function registerUser(e) {
    e.preventDefault();

    // CHANGE 5: values are cleaned first. Email is lowercased so
    // "Merci@mail.com" and "merci@mail.com" count as the same user.
    const name = regName.value.trim();
    const email = regEmail.value.trim().toLowerCase();
    const password = regPassword.value;

    // CHANGE 6: NEW validation. Before, empty fields could be saved.
    if (!name || !email || !password) {
        alert("Please fill in all fields.");
        return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }
    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    const users = getUsers(); // CHANGE 7: uses the safe helper from step 2

    // CHANGE 8: duplicate check uses the cleaned, lowercase email
    if (users.some(user => user.email === email)) {
        alert("User already exists."); // CHANGE 9: fixed typo "arleardy"
        return;
    }

    users.push({
        name: name,
        email: email,
        password: await hashPassword(password) // CHANGE 10: save the hash, not the password
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful."); // CHANGE 11: fixed grammar
    window.location.href = "login.html";
}

// ---------- 4. EVENTS ----------
// CHANGE 12: the listener is attached in JS, replacing onclick in the HTML.
// It also lets the Enter key submit the form.
registerForm.addEventListener("submit", registerUser);