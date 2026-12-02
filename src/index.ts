import { Biblioteca } from "./classes/biblioteca.js";
import { livro } from "./classes/livro.js";
import { dvd } from "./classes/dvd.js";
import { periodico } from "./classes/periodicos.js";
import { equipamento } from "./classes/equipamento.js";
import { usuario } from "./classes/usuario.js";

import {
    bibliotecaErros,
    ItemIndisponivelException,
    UsuarioBloqueadoException,
    ItemNaoEncontradoException,
    UsuarioNaoEncontradoException,
    EmprestimoNaoEncontradoException
} from "./exceptions/bibliotecaErros.js";

const biblioteca = new Biblioteca();

function tratarErro(erro: unknown): void {

    if (erro instanceof ItemIndisponivelException) {
        console.log(erro.message);

    } else if (erro instanceof UsuarioBloqueadoException) {
        console.log(erro.message);

    } else if (erro instanceof ItemNaoEncontradoException) {
        console.log(erro.message);

    } else if (erro instanceof UsuarioNaoEncontradoException) {
        console.log(erro.message);

    } else if (erro instanceof EmprestimoNaoEncontradoException) {
        console.log(erro.message);

    } else if (erro instanceof bibliotecaErros ) {
        console.log(erro.message);

    } else {
        console.log("Ocorreu um erro inesperado.");
    }
}

const usuario1 = new usuario("2024001", "José");
const usuario2 = new usuario("2024002", "Maria");
const usuario3 = new usuario("2024003", "João", true);

biblioteca.cadastrarUsuario(usuario1);
biblioteca.cadastrarUsuario(usuario2);
biblioteca.cadastrarUsuario(usuario3);

const livro1 = new livro("L01", "Dom Casmurro");
const livro2 = new livro("L02", "O Pequeno Príncipe");

const dvd1 = new dvd("D01", "Interestelar");
const dvd2 = new dvd("D02", "Batman");

const periodico1 = new periodico("P01", "Revista Ciência");
const periodico2 = new periodico("P02", "Revista Tecnologia");

const equipamento1 = new equipamento("E01", "Calculadora");
const equipamento2 = new equipamento("E02", "Projetor");

biblioteca.cadastrarItem(livro1);
biblioteca.cadastrarItem(livro2);

biblioteca.cadastrarItem(dvd1);
biblioteca.cadastrarItem(dvd2);

biblioteca.cadastrarItem(periodico1);
biblioteca.cadastrarItem(periodico2);

biblioteca.cadastrarItem(equipamento1);
biblioteca.cadastrarItem(equipamento2);



console.log("empretimos");

try {
    biblioteca.emprestar("2024001", "L01");
} catch (erro) {
    tratarErro(erro);
}

try {
    biblioteca.emprestar("2024002", "D01");
} catch (erro) {
    tratarErro(erro);
}

try {
    biblioteca.emprestar("2024001", "P01");
} catch (erro) {
    tratarErro(erro);
}

console.log("item indisponível");

try {
    biblioteca.emprestar("2024001", "L01");
} catch (erro) {
    tratarErro(erro);
}

console.log("usuario não existe");

try {
    biblioteca.emprestar("9999999", "L02");
} catch (erro) {
    tratarErro(erro);
}

console.log("usuario bloqueado");

try {
    biblioteca.emprestar("2024003", "L02");
} catch (erro) {
    tratarErro(erro);
}

console.log("teste inexistente");

try {
    biblioteca.emprestar("2024001", "X99");
} catch (erro) {
    tratarErro(erro);
}

console.log("devoluções");

try {
    biblioteca.devolver("L01");
} catch (erro) {
    tratarErro(erro);
}

try {
    biblioteca.devolver("D01");
} catch (erro) {
    tratarErro(erro);


console.log("teste devolução sem empréstimo");

try {
    biblioteca.devolver("L01");
} catch (erro) {
    tratarErro(erro);
}

console.log("itens disponíveis");

const disponiveis = biblioteca.itensDisponiveis();

disponiveis.forEach(item => {

    console.log(
        `${item.getCodigo()} - ${item.getTitulo()} - Prazo: ${item.getPrazo()} dias`
    );

})};