import { itens } from "./itens.js";
export class equipamento extends itens {
    constructor(codigo, titulo) {
        super(codigo, titulo, 1);
    }
}
