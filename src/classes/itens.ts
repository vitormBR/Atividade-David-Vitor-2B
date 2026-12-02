import { Emprestavel } from "../interfaces/emprestavel.js";

export abstract class itens implements Emprestavel {

    private codigo: string;
    private titulo: string;
    private disponivel: boolean;
    private prazo: number;

    constructor(codigo: string, titulo: string, prazo: number) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.disponivel = true;
        this.prazo = prazo;
    }

    getCodigo(): string {
        return this.codigo;
    }

    setCodigo(codigo: string): void {
        this.codigo = codigo;
    }

    getTitulo(): string {
        return this.titulo;
    }

    setTitulo(titulo: string): void {
        this.titulo = titulo;
    }

    getDisponivel(): boolean {
        return this.disponivel;
    }

    setDisponivel(disponivel: boolean): void {
        this.disponivel = disponivel;
    }

    getPrazo(): number {
        return this.prazo;
    }

    setPrazo(prazo: number): void {
        this.prazo = prazo;
    }

    estaDisponivel(): boolean {
        return this.disponivel;
    }

    marcarComoEmprestado(): void {
        this.disponivel = false;
    }

    marcarComoDevolvido(): void {
        this.disponivel = true;
    }
}