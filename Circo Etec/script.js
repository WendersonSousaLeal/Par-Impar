
function mostrarPares() {
    
    let numero = parseInt(document.getElementById("numeroInput").value);


    if (isNaN(numero)) {
        alert("Por favor, digite um número válido.");
        return;
    }

    if (numero % 2 !== 0) {
        numero++;
    }

    let resultado = `<h2>Os números pares a partir de ${numero} são:</h2><ul>`;
    
    for (let i = numero; i <= numero + 50; i += 2) {
        resultado += `<li>${i}</li>`;
    }

    resultado += `</ul>`;

    
    document.getElementById("resultado").innerHTML = resultado;
}
