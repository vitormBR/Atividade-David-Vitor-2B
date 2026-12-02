export class usuario {
    matricula;
    nome;
    bloqueado;
    constructor(matricula, nome, bloqueado = false) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = bloqueado;
    }
    getMatricula() {
        return this.matricula;
    }
    setMatricula(matricula) {
        this.matricula = matricula;
    }
    getNome() {
        return this.nome;
    }
    setNome(nome) {
        this.nome = nome;
    }
    getBloqueado() {
        return this.bloqueado;
    }
    setBloqueado(bloqueado) {
        this.bloqueado = bloqueado;
    }
}
