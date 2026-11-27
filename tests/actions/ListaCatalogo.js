const { expect } = require('@playwright/test')

export class ListaCatalogo {
    constructor(page) {
        this.page = page
        this.campoBusca = page.getByPlaceholder('Busque pelo nome')
        this.botaoBuscar = page.locator('.actions button')
        this.linhas = page.getByRole('row')
    }

    async buscar(termo) {
        await this.campoBusca.fill(termo)
        await this.botaoBuscar.click()
    }

    linhaPorTitulo(titulo) {
        const capa = this.page.getByRole('img', { name: titulo, exact: true })
        return this.linhas.filter({ has: capa })
    }

    async verificarTitulos(titulos) {
        await expect(this.linhas).toHaveCount(titulos.length)
        for (const titulo of titulos) {
            await expect(this.linhaPorTitulo(titulo)).toBeVisible()
        }
    }
}
