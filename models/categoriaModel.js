//File System fs -> responsável pelo Crud em arquivos
const fs = require('fs');

// posibilita enxergar o caminho do arquivo json
const path = require('path');

//Caminho do arquivo json
const filePath = path.join(__dirname, '../data/categorias.json');

//Função para ler o arquivo json
function lerDados() {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
}   

//função para listar as categorias
function listar() {
    return lerDados();
}

module.exports = {
    listar
}
