var impar = document.getElementById("imparBtn");
var par = document.getElementById("parBtn");
var valorEscolhido = document.getElementById("valorInput");
var iniciarJogo = document.getElementById("valorBtn");

var opcao = 55;

par.addEventListener("click", function () {
    opcao = 0; 
    alert("Você escolheu PAR");
});

impar.addEventListener("click", function () {
    opcao = 1; 
    alert("Você escolheu ÍMPAR");
});

iniciarJogo.addEventListener("click", function () {

    if (opcao === 55) {
        alert("Escolha Par ou Ímpar primeiro!");
        return;
    }

    var maquina = Math.floor(Math.random() * 10) + 1;
    console.log("Máquina:", maquina);

    var jogador = parseInt(valorEscolhido.value);

    var restoDaSoma = (maquina + jogador) % 2;

    if (restoDaSoma == opcao) {
        alert(
            "Você Ganhou!\n" +
            "Sua jogada: " + jogador +
            "\nMáquina: " + maquina +
            "\nSoma: " + (jogador + maquina)
        );
    } else {
        alert(
            "Você Perdeu!\n" +
            "Sua jogada: " + jogador +
            "\nMáquina: " + maquina +
            "\nSoma: " + (jogador + maquina)
        );
    }
});