import { itens } from "./itens.js";

export class livro extends itens {

constructor(codigo: string, titulo: string) {
        super(codigo, titulo, 14);
    }
}