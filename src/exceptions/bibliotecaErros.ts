export class bibliotecaErros extends Error {

    constructor(mensagem: string) {
        super(mensagem);
        this.name = "BibliotecaException";
    }
}

export class ItemIndisponivelException extends bibliotecaErros {

    constructor(codigo: string) {
        super(`Item ${codigo} não está disponível.`);
        this.name = "ItemIndisponivelException";
    }
}

export class UsuarioBloqueadoException extends bibliotecaErros  {

    constructor(matricula: string) {
        super(`Usuário ${matricula} está bloqueado.`);
        this.name = "UsuarioBloqueadoException";
    }
}

export class ItemNaoEncontradoException extends bibliotecaErros  {

    constructor(codigo: string) {
        super(`Item ${codigo} não encontrado.`);
        this.name = "ItemNaoEncontradoException";
    }
}

export class UsuarioNaoEncontradoException extends bibliotecaErros  {

    constructor(matricula: string) {
        super(`Usuário com matrícula ${matricula} não encontrado.`);
        this.name = "UsuarioNaoEncontradoException";
    }
}

export class EmprestimoNaoEncontradoException extends bibliotecaErros  {

    constructor(codigo: string) {
        super(`Não existe empréstimo ativo para o item ${codigo}.`);
        this.name = "EmprestimoNaoEncontradoException";
    }
}