function loginUser(e) {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(
        u => u.email === logEmail.value && u.password === logPassword.value
    );
    if (!user) {
        alert("wrong email or password");
        return;
    }
    localStorage.setItem("loggedUser", user.name);
    alert("login successful");
    
}