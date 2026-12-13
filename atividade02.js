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

function atualizar(nome, quantidade) { // Recebe os novos dados
 const indice = produtos.indexOf(nome); // Busca a posição
 if (indice !== -1) { // Confirma que encontrou o nome
 estoque[indice] = quantidade; // Atualiza a quantidade
 console.log("Atualizado:", nome, quantidade); // Confirma
 } else { // Trata nome inexistente
 console.log("Item não encontrado:", nome); // Avisa
 } // Encerra a condição
} // Encerra a função
atualizar("Teclado", 10); // Troca 7 por 10
atualizar("Impressora", 3); // Testa busca inexistente
Atualizado: Teclado 10
Item não encontrado: Impressora

const ultimo = produtos.pop(); // Retira o último nome
estoque.pop(); // Retira a quantidade correspondente
console.log("Último retirado:", ultimo); // Mostra Headset
const primeiro = produtos.shift(); // Retira o primeiro nome
estoque.shift(); // Retira a primeira quantidade
console.log("Primeiro retirado:", primeiro); // Mostra Monitor
const posicao = produtos.indexOf("Webcam"); // Localiza Webcam
if (posicao !== -1) { // Confirma que existe
 produtos.splice(posicao, 1); // Remove o nome
 estoque.splice(posicao, 1); // Remove a quantidade
 console.log("Removido: Webcam"); // Confirma remoção
} // Encerra a condição
Último retirado: Headset
Primeiro retirado: Monitor
Removido: Webcam

