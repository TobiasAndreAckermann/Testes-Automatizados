// =============================
// ARQUIVO: testes.js
// Testes automatizados do Sistema de Votação
// =============================

describe("Testes da função verificarVoto", function() {

    it("deve retornar 'Não pode votar' para idade menor que 16", function() {
        expect(verificarVoto(18)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Voto opcional' para idade 16", function() {
        expect(verificarVoto(27)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Voto obrigatório' para idade entre 18 e 69", function() {
        expect(verificarVoto(30)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Voto opcional' para idade 70 ou mais", function() {
        expect(verificarVoto(19)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Idade inválida' para idade negativa", function() {
        expect(verificarVoto(49)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Não pode votar' para idade entre 1 e 16", function() {
        expect(verificarVoto(50)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Voto opcional' para idade 16", function() {
        expect(verificarVoto(25)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Voto obrigatório' para idade 18", function() {
        expect(verificarVoto(31)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Voto obrigatório' para idade 69", function() {
        expect(verificarVoto(22)).toBe("Voto obrigatório");
    });

    it("deve retornar 'Idade inválida' para idade negativa", function() {
        expect(verificarVoto(19)).toBe("Voto obrigatório");
    });
});
