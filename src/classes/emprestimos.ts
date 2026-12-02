import { usuario } from "./usuario.js";
import { itens } from "./itens.js";

export class Emprestimo {

    private usuario: usuario;
    private item: itens;
    private dataEmprestimo: Date;
    private dataPrevistaDevolucao: Date;

    constructor(usuario: usuario, item: itens) {

        this.usuario = usuario;
        this.item = item;

        this.dataEmprestimo = new Date();

        this.dataPrevistaDevolucao = new Date();

        this.dataPrevistaDevolucao.setDate(
            this.dataPrevistaDevolucao.getDate() + item.getPrazo()
        );
    }

    getUsuario(): usuario {
        return this.usuario;
    }

    getItem(): itens {
        return this.item;
    }

    getDataEmprestimo(): Date {
        return this.dataEmprestimo;
    }

    getDataPrevistaDevolucao(): Date {
        return this.dataPrevistaDevolucao;
    }
}