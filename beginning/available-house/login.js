// ---------- 1. ELEMENTS ----------
// CHANGE 1: elements are selected with getElementById instead of relying
// on the ids as global variables.
const loginForm = document.getElementById("loginForm");
const logEmail = document.getElementById("logEmail");
const logPassword = document.getElementById("logPassword");

// ---------- 2. HELPERS ----------
// CHANGE 2: safe reading of users. Broken JSON no longer crashes the script.
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("users")) || [];
    } catch (error) {
        return [];
    }
}

// CHANGE 3: NEW. Same hashPassword() as register.js. It MUST be identical,
// because register.js now saves the hash, not the plain password.
async function hashPassword(password) {
    const data = new TextEncoder().encode(password);
    const buffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// ---------- 3. ACTION ----------
// CHANGE 4: the function is async because hashing returns a Promise.
async function loginUser(e) {
    e.preventDefault();

    // CHANGE 5: clean the email the same way as registration
    // (trim spaces + lowercase), otherwise "Merci@mail.com" would fail.
    const email = logEmail.value.trim().toLowerCase();

    // CHANGE 6: hash the typed password, then compare hash to hash.
    const hashed = await hashPassword(logPassword.value);

    // CHANGE 7: let -> const (these values never change)
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === hashed);

    if (!user) {
        alert("Wrong email or password."); // CHANGE 8: capitalized message
        return;
    }

    // CHANGE 9: your "loggedUser" key is kept, so other pages that read it
    // still work. Only the name is saved, never the password.
    localStorage.setItem("loggedUser", user.name);

    alert("Login successful.");

    // CHANGE 10: NEW redirect. Before, the user stayed on the login page
    // after a successful login.
    window.location.href = "beginning.html";
}

// ---------- 4. EVENTS ----------
// CHANGE 11: the listener is attached in JS. This replaces
// onsubmit="loginUser(event)" in login.html.
loginForm.addEventListener("submit", loginUser);