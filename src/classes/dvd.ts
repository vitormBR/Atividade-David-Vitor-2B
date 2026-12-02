import { itens} from "./itens.js";

export class dvd extends itens {

constructor(codigo: string, titulo: string) {
        super(codigo, titulo, 7);
    }
}