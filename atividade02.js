let produtos = ["Monitor", "Mouse", "Teclado", "Webcam"]; // Nomes
let estoque = [4, 12, 7, 2]; // Quantidades correspondentes
console.log("=== Lista inicial ==="); // Título do relatório
for (let i = 0; i < produtos.length; i++) { // Percorre os índices
 console.log(i, produtos[i], estoque[i]); // Mostra cada par
} // Encerra o laço
0 Monitor 4
1 Mouse 12
2 Teclado 7
3 Webcam 2

function cadastrar(nome, quantidade) { // Recebe os dados
 if (!produtos.includes(nome) && // Exige nome novo
 Number.isInteger(quantidade) && quantidade >= 0) { // Valida
 produtos.push(nome); // Adiciona o nome ao final
 estoque.push(quantidade); // Adiciona a quantidade ao final
 console.log("Cadastrado:", nome); // Confirma inclusão
 } else { // Trata cadastro inválido
 console.log("Cadastro recusado:", nome); // Exibe aviso
 } // Encerra a decisão
} // Encerra a função
cadastrar("Headset", 9); // Inclui um produto novo
cadastrar("Mouse", 5); // Testa um nome repetido
Cadastrado: Headset
Cadastro recusado: Mouse
