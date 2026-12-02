export class Emprestimo {
    usuario;
    item;
    dataEmprestimo;
    dataPrevistaDevolucao;
    constructor(usuario, item) {
        this.usuario = usuario;
        this.item = item;
        this.dataEmprestimo = new Date();
        this.dataPrevistaDevolucao = new Date();
        this.dataPrevistaDevolucao.setDate(this.dataPrevistaDevolucao.getDate() + item.getPrazo());
    }
    getUsuario() {
        return this.usuario;
    }
    getItem() {
        return this.item;
    }
    getDataEmprestimo() {
        return this.dataEmprestimo;
    }
    getDataPrevistaDevolucao() {
        return this.dataPrevistaDevolucao;
    }
}
