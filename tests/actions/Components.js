const { expect } = require('@playwright/test')

export class Popup {

    constructor(page){
        this.page = page
        this.mensagem = page.locator('.swal2-html-container')
    }

    async close() {
        await this.page.getByRole('button', { name: 'Ok', exact: true }).click()
        await expect(this.mensagem).toBeHidden()
    }
}
