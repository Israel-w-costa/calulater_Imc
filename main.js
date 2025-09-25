const form = document.getElementById("form");
const button = document.getElementById("submit");
const div = document.getElementsByClassName("container-result")[0];

const nomeInput = document.getElementById("nome");
const alturaInput = document.getElementById("altura");
const pesoInput = document.getElementById("peso");

button.addEventListener('click', (e)=> {
    e.preventDefault();
        const nome = form.elements["nome"].value;
        const altura = Number(form.elements["altura"].value);
        const peso = Number(form.elements["peso"].value);
        const result = peso * altura;
        
       showDiv();
       writeResult(nome, result);
       form.reset();
    })
 
function showDiv () {
    div.style.display = "block";
}

function writeResult (nome,result) {
    div.textContent = "O Imc de " + nome + " é: " + result;  
}

function cleanInput () {
    nomeInput.value ="";
    alturaInput.value ="";
    pesoInput.value ="";
} 