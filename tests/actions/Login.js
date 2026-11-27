const { expect } = require ('@playwright/test')

export class Login {
    
    constructor(page) {
        this.page = page
        this.formulario = page.locator('.login-form')
        this.campoEmail = page.getByPlaceholder('E-mail')
        this.campoSenha = page.getByPlaceholder('Senha')
        this.botaoEntrar = page.getByText('Entrar')
        this.alertas = page.locator('span[class$=alert]')
        this.usuarioLogado = page.locator('.logged-user')
    }

    async do(email, password, username) {
        await this.visit()
        await this.submit(email, password)
        await this.isLoggedIn(username)
    }

    async visit() {
        await this.page.goto("/admin/login");

        await expect(this.formulario).toBeVisible()
    }

    async submit(email, password) {
        await this.campoEmail.fill(email)
        await this.campoSenha.fill(password)
        await this.botaoEntrar.click()
    }

    async isLoggedIn(username) {
        await expect(this.usuarioLogado).toHaveText(`Olá, ${username}`)
    }
}
