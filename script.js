function login() {
    const username = document.querySelector('input[type="text"]').value;
    const password = document.querySelector('input[type="password"]').value;

    if (username === "admin" && password === "Gladiool2026") {
        alert("Login berhasil!");

        // Redirect ke Google Sites
        window.location.href = "https://sites.google.com/view/gladioolsmansatama";
        
    } else {
        alert("Username atau Password salah!");
    }
}