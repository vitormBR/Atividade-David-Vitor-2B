import { itens } from "./itens.js";
export class periodico extends itens {
    constructor(codigo, titulo) {
        super(codigo, titulo, 3);
    }
}
