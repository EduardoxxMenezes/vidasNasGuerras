const registerForm = document.querySelector('#registration');
const sendButton = document.querySelector('#registerSubmit');

function validatePassword(password, validatePassword){
    if(password != validatePassword){
        alert("A senha e a devem ser idênticas.");
        return false;
    }
    return true;
}

async function registerUser({name, email,  password, originCountry, isRefugee}){
    try{
    const res = await fetch('http://localhost:3000/api/user',{
        method:  "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, eamil, password, isRefugee})
    })

    const data = await res.json;
    if(!res.ok) throw new Error(data.message || "Erro ao cadastrar usuário.");
    alert("Usuário cadastrado com sucesso.");

}catch(error){
    console.log(error)
    alert("Ocorreu um erro na requisição: " + error.message)
}
}

if(registerForm){
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const password = document.querySelector("#password").value;
        const confirmPassword = document.querySelector("#passwordConfirm").value;
        const originCountry = document.querySelector("#originCountry").value.trim();
        const isRefugee = document.querySelector("#isRefugee").value;

        if(!validatePassword(password,confirmPassword)) return;

        await registerUser({name, email, password, originCountry, isRefugee});

    })
}