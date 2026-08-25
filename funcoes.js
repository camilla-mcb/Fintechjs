const clientes = ["Ricardo", " Laura"]

function ola(nome){
    console.log(`Bem-vindo ${nome}`);
}

for(pessoas of clientes){
    ola(pessoas);
}