//File System fs -> responsável pelo Crud em arquivos
const fs = require('fs');

// posibilita enxergar o caminho do arquivo json
const path = require('path');

//Caminho do arquivo json
const filePath = path.join(__dirname, '../data/fornecedor.json');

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

function salvar(fornecedor) {
    let fornecedores = lerDados();
    const novo = {
        id: fornecedores.length > 0 ? 
        fornecedores[fornecedores.length - 1].id + 1 
        : 1,
        nome: fornecedor.nome
        //email: fornecedor.email
    };
    fornecedores.push(novo);
    salvarDados(fornecedores);
}

module.exports = {
    listar,
    salvar
}
