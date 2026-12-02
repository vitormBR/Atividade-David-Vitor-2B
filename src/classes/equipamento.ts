import { itens } from "./itens.js";

export class equipamento extends itens {

constructor(codigo: string, titulo: string) {
        super(codigo, titulo, 1);
    }
}