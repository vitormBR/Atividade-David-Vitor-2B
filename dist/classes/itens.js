export class itens {
    codigo;
    titulo;
    disponivel;
    prazo;
    constructor(codigo, titulo, prazo) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.disponivel = true;
        this.prazo = prazo;
    }
    getCodigo() {
        return this.codigo;
    }
    setCodigo(codigo) {
        this.codigo = codigo;
    }
    getTitulo() {
        return this.titulo;
    }
    setTitulo(titulo) {
        this.titulo = titulo;
    }
    getDisponivel() {
        return this.disponivel;
    }
    setDisponivel(disponivel) {
        this.disponivel = disponivel;
    }
    getPrazo() {
        return this.prazo;
    }
    setPrazo(prazo) {
        this.prazo = prazo;
    }
    estaDisponivel() {
        return this.disponivel;
    }
    marcarComoEmprestado() {
        this.disponivel = false;
    }
    marcarComoDevolvido() {
        this.disponivel = true;
    }
}
