export class usuario {

    private matricula: string;
    private nome: string;
    private bloqueado: boolean;

    constructor(
        matricula: string,
        nome: string,
        bloqueado: boolean = false
    ) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = bloqueado;
    }

    getMatricula(): string {
        return this.matricula;
    }

    setMatricula(matricula: string): void {
        this.matricula = matricula;
    }

    getNome(): string {
        return this.nome;
    }

    setNome(nome: string): void {
        this.nome = nome;
    }

    getBloqueado(): boolean {
        return this.bloqueado;
    }

    setBloqueado(bloqueado: boolean): void {
        this.bloqueado = bloqueado;
    }
}