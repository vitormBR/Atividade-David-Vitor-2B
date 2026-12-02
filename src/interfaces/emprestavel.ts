export interface Emprestavel {
    estaDisponivel(): boolean;
    marcarComoEmprestado(): void;
    marcarComoDevolvido(): void;
    getPrazo(): number;
}