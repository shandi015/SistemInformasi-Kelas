document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); // biar ga reload

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // validasi kosong
    if (username === "" && password === "") {
        alert("Username dan password harus diisi!");
        return;
    }

    if (username === "") {
        alert("Username harus diisi!");
        return;
    }

    if (password === "") {
        alert("Password harus diisi!");
        return;
    }

    // validasi login
    if (username === "admin123" && password === "123") {
        alert("Login sukses!");
        window.location.href = "pages/home.html";
    } else {
        alert("Username atau password salah!");
    }
});
