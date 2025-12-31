"use strict";//força uso da versão 5 do javascript

//cria constantes para acessar objetos no documento html
const cxInput = document.querySelector(".inputBusca")
const cxResultado = document.querySelector(".divResultado")

// function ocultarForm() {
//     //cxInput.classList.toggle("ocultar")
//     cxResultado.classList.toggle("ocultar")
// }
// Outra forma de trabalhar a função ocultarForm
const ocultarForm = () => {
    //troca a classe da divResultado pelo ocultar
    cxResultado.classList.toggle("ocultar")
}

//pesquisa qual a cidade para previsão do tempo
function PesquisaCidade() {
    let dados = document.getElementById("cidade").value;
    if (dados.value != "") {
        ColetarCidade(dados);
        ocultarForm();
    } else {
        alert("Favor digitar uma cidade válida.")
    }
}

//chave do desenvolvedor para acessar a API
const key = "91fd374470118ffd6fce69fa801af5ce";

//Busca pela cidade na API da Previsão do Tempo e retorna no formato objeto json.
async function ColetarCidade(dados) {
    //Biblioteca fetch é usada para buscar a API ou WebService e armazenar como objeto.
    const dado = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${dados}&appid=${key}&units=metric&lang=pt_br`).then(
        (Response) => Response.json()
    );
    DadosTela(dado);
}

//Envia os dados retornado para a tela html.
function DadosTela(dado) {
    console.log(dado);
    document.querySelector(".tempCidade").innerHTML = "Tempo " + dado.name;
    document.querySelector(".temperatura").innerHTML = dado.main.temp + " °C";
    document.querySelector(".icons").scr = `https://openweathermap.org/img/wn/${dado.weather[0].icon}.png`;
    document.querySelector(".tempo").innerHTML = dado.weather[0].description;
    document.querySelector(".umidade").innerHTML = "Umidade: " + dado.main.humidity + "%";
}
