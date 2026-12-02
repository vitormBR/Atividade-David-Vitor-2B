import { itens } from "./itens.js";

export class periodico extends itens {

constructor(codigo: string, titulo: string) {
        super(codigo, titulo, 3);
    }
}