javascript 
let materiais = ["Caderno", "Lápis", "Régua", "Cola"]; // Cria a lista
console.log(materiais[0]); // Exibe o primeiro item
materiais[1] = "Caneta"; // Altera o segundo item
materiais.push("Borracha", "Tesoura"); // Adiciona dois itens
console.log(materiais.length); // Mostra a quantidade: 6
console.log(materiais.pop()); // Retira Tesoura
console.log(materiais.shift()); // Retira Caderno
let posicao = materiais.indexOf("Régua"); // Localiza Régua
if (posicao !== -1) { // Confirma que o item existe
 materiais.splice(posicao, 1); // Remove um item
} // Encerra a condição
console.log(materiais.includes("Cola")); // Mostra true
console.log(materiais.includes("Mochila")); // Mostra false
materiais.sort(); // Ordena os nomes
for (let i = 0; i < materiais.length; i++) { // Percorre a lista
 console.log(i, materiais[i]); // Mostra índice e nome
} // Encerra o laço

const compras = [12, 8, 20, 10]; // Valores em reais
let total = 0; // Inicia o acumulador
for (let i = 0; i < compras.length; i++) { // Percorre valores
 total += compras[i]; // Soma o valor atual
 if (compras[i] >= 10 && compras[i] <= 20) { // Testa faixa
 console.log(compras[i], "Na faixa"); // Exibe classificação
 } else { // Trata os demais valores
 console.log(compras[i], "Fora da faixa"); // Exibe aviso
 } // Encerra a decisão
} // Encerra a repetição

const media = total / compras.length; // Calcula a média
const maior = Math.max(...compras); // Obtém o maior valor
const menor = Math.min(...compras); // Obtém o menor valor
console.log("Total: R$", total); // Exibe a soma
console.log("Média: R$", media.toFixed(2)); // Exibe a média
console.log("Maior:", maior, "Menor:", menor); // Exibe extremos
const status = total <= 50 ? "No orçamento" : "Acima"; // Decide
console.log(status); // Exibe a situação do orçamento

