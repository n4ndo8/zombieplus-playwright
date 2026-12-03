export class ModalFila {
    constructor(raiz) {
        this.titulo = raiz.getByRole('heading')
        this.campoNome = raiz.getByPlaceholder('Informe seu nome')
        this.campoEmail = raiz.getByPlaceholder('Informe seu email')
        this.botaoEnviar = raiz.getByText('Quero entrar na fila!')
        this.alertas = raiz.locator('.alert')
    }

    async enviar(nome, email) {
        await this.campoNome.fill(nome)
        await this.campoEmail.fill(email)
        await this.botaoEnviar.click()
    }
}
