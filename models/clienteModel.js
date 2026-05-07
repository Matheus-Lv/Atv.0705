//File System fs -> responsável pelo Crud em arquivos
const fs = require('fs');

// posibilita enxergar o caminho do arquivo json
const path = require('path');

//Caminho do arquivo json
const filePath = path.join(__dirname, '../data/cliente.json');

//Função para ler o arquivo json
function lerDados() {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
}   

//função para listar as categorias
function listar() {
    return lerDados();
}


function salvarDados(dados){
    fs.writeFileSync(
        filePath,
        JSON.stringify(dados, null, 2)
    );
}

function salvar(cliente) {
    let clientes = lerDados();
    const novo = {
        id: clientes.length > 0 ? 
        clientes[clientes.length - 1].id + 1 
        : 1,
        nome: cliente.nome
        //email: cliente.email
    };
    clientes.push(novo);
    salvarDados(clientes);
}

module.exports = {
    listar,
    salvar
}
