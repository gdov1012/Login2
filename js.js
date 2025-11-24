
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCEaldys6R-QAjS73fiBdxlLEWLGj7EU1g",
    authDomain: "atividadelogin-79581.firebaseapp.com",
    projectId: "atividadelogin-79581",
    storageBucket: "atividadelogin-79581.firebasestorage.app",
    messagingSenderId: "1002822975856",
    appId: "1:1002822975856:web:37f9453e38e0ad9d924fb5",
    measurementId: "G-Z5LQ8B5GCQ"
};

// Initialize Firebase
window.fbApp = initializeApp(firebaseConfig);
window.analytics = getAnalytics(window.fbApp);
console.log(window.fbApp);

// codigo para linkar o formulario com o arquivo FirebaseAuthService
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("cadastroForm");

    formulario.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;

        //mandando dados do form para o FireBase
        const FirebaseAuthService = new FireBaseAuthService(window.fbApp);
        FirebaseAuthService.criarUsuarioComEmailESenha(email, senha);
        //se o login ocorrer de forma correta ira levar o usuario a pagina de perfil
        if (FirebaseAuthService.criarUsuarioComEmailESenha(email, senha) = erro) {
            console.log("Erro")
        }
        else {
            document.getElementById("Enviar").addEventListener("click", () => {
                window.location.href = "perfil.html"
            })
        }

    });
});