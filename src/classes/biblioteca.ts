import { usuario } from "./usuario.js";
import { itens } from "./itens.js";
import { Emprestimo } from "./emprestimos.js";

import {
    ItemIndisponivelException,
    UsuarioBloqueadoException,
    ItemNaoEncontradoException,
    UsuarioNaoEncontradoException,
    EmprestimoNaoEncontradoException
} from "../exceptions/bibliotecaErros.js";

export class Biblioteca {
                    
    private usuarios: usuario[] = [];
    private itens: itens[] = [];
    private emprestimos: Emprestimo[] = [];

    cadastrarUsuario(usuario: usuario): void {
        this.usuarios.push(usuario);
    }

    cadastrarItem(item: itens): void {
        this.itens.push(item);
    }

    emprestar(matricula: string, codigo: string): void {

        const usuario = this.usuarios.find(
            u => u.getMatricula() === matricula
        );

        if (!usuario) {
            throw new UsuarioNaoEncontradoException(matricula);
        }

        const item = this.itens.find(
            i => i.getCodigo() === codigo
        );

        if (!item) {
            throw new ItemNaoEncontradoException(codigo);
        }

        if (usuario.getBloqueado()) {
            throw new UsuarioBloqueadoException(matricula);
        }

        if (!item.estaDisponivel()) {
            throw new ItemIndisponivelException(codigo);
        }

        item.marcarComoEmprestado();

        const emprestimo = new Emprestimo(usuario, item);

        this.emprestimos.push(emprestimo);

        console.log(
            `Empréstimo realizado: ${item.getTitulo()} para ${usuario.getNome()}`
        );

        console.log(`Prazo: ${item.getPrazo()} dias`);

        console.log(
            `Devolução prevista: ${emprestimo.getDataPrevistaDevolucao().toLocaleDateString()}`
        );
    }

    devolver(codigo: string): void {

        const item = this.itens.find(
            i => i.getCodigo() === codigo
        );

        if (!item) {
            throw new ItemNaoEncontradoException(codigo);
        }

        const emprestimo = this.emprestimos.find(
            e => e.getItem().getCodigo() === codigo
        );

        if (!emprestimo) {
            throw new EmprestimoNaoEncontradoException(codigo);
        }

        item.marcarComoDevolvido();

        this.emprestimos = this.emprestimos.filter(
            e => e !== emprestimo
        );

        console.log(`Item ${codigo} devolvido com sucesso!`);
    }

    itensDisponiveis(): itens[] {

        return this.itens.filter(
            item => item.estaDisponivel()
        );
    }
}