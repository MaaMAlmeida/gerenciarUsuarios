const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios1');
const { expect } = require('chai');

describe ('Testar as funcoes de gestao de Usaurios',  function(){
    it('Validar que posso adicionar um novo nome de usuario na lista', function(){
        
        // 1. Adiconar um novo nome na lista de usuarios
            adicionarNovoUsuario({
                nome: 'Maria',
                email: 'maria@gospel.com'
            });
        // 2. Retornar a lista de usuarios na caixa de lista de usuarios
            const listaDeUsuarios = retornarUsuarios();

        // 3. Comparar se o novo nome esta no fim da lista de usuarios
            expect (listaDeUsuarios.at(-1).nome).to.equal('Maria');
            expect (listaDeUsuarios.at(-1).email).to.equal('maria@gospel.com');
    });
});