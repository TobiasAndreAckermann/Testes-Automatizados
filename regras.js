// =============================
// ARQUIVO: regras.js
// Sistema de Votação por Idade
// =============================

/**
 * Função que recebe a idade e retorna o tipo de voto permitido.
 * @param {number} idade 
 * @returns {string}
 */
function verificarVoto(idade) {
    if (idade < 0 || isNaN(idade)) {
        return "Idade inválida";
    }

    if (idade < 16) {
        return "Não pode votar";
    }

    if ((idade >= 16 && idade < 18) || idade >= 70) {
        return "Voto opcional";
    }

    return "Voto obrigatório";
}
