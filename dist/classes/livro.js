import { itens } from "./itens.js";
export class livro extends itens {
    constructor(codigo, titulo) {
        super(codigo, titulo, 14);
    }
}
