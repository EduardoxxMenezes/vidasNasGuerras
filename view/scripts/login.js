
const loginForm = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

function validateLogin(email, password) {
    if (!email || !password) {
        alert("insira seu cadastro.");
        return false;
    }
    return true;
}

function saveUserData(user, token) {
    localStorage.setItem("userId", user.id);
    localStorage.setItem("token", token);
}

async function handleLogin(event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!validateLogin(email, password)) return;

    try {
        const res = await fetch("http://localhost:3000/api/user/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({email, password}),
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Erro ao fazer login");
            return;
        }

        saveUserData(data.user, data.token);
        alert("login realizado com sucesso.");
        window.location.href = "./View/home.html";

    } catch (error) {
        alert("Erro na requisição: " + error.message);
    }
}


function handleLogout() {
    localStorage.removeItem("userId");
    localStorage.removeItem("token");
    window.location.href = "../../index.html";
}

document.addEventListener("DOMContentLoaded", () => {
    const logoutLinks = document.querySelectorAll('a[href="../index.html"]');
    logoutLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            handleLogout();
        });
    });
});

if (loginForm) loginForm.addEventListener("submit", handleLogin);