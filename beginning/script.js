function registerUser(e) {
    e.preventDefault();
    let users=JSON.parse(localStorage.getItem("users")) || [];

    if(users.find(u => u.email === regEmail.value)) {
        alert("user arleardy exists");
        return;
    }
    users.push({
        name: regName.value,
        email: regEmail.value,
        password: regPassword.value
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("registration successfully");
    window.location.href="login.html";

}