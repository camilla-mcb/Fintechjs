// let fila = ["Luiz"," Ana"," Roberta"];
// console.log(`Fila atual: ${fila}`);

// while(fila.length > 0){
//     console.log(`Atendendo o cliente: ${fila[0]}`);
//     fila.shift();
//     exibir();
// }
// console.log("Fim da fila")

// function exibir(){
//     if(fila.length == 0){
//         console.log("Fila vazia");
//     }else{
//         console.log("Fila atual: " + fila);
//     }
// }

function adicionarCliente(){
    let nome = prompt("Digite o nome do cliente: ");
    if(nome){
        fila.push(nome);
    }
}

function atenderCliente(){
    if(fila.length>0){
        let nome = fila.shift();
        alert(`cliente ${nome} atendido!`);
    }
    exibirFila();
    atenderProximoCliente();
}

function exibirFila() {
    if(fila.length == 0) {
        alert('Fila vazia!');
    }else {
        alert('Fila atual: ' + fila);
    }
}

function atenderProximoCliente() {
    if(fila.length > 0) {
        let atender = confirm('Deseja atender o próximo cliente?');
        if(atender) {
            atenderCliente();
        } else {
            alert('Atendimento encerrado.');
        }   
    }
}