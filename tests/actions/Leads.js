const { expect } = require('@playwright/test')
const { ModalFila } = require('./ModalFila')

export class Leads {

    constructor(page) {
        this.page = page
        this.modalFila = new ModalFila(page.getByTestId('modal'))
    }

    async visit() {
        await this.page.goto('/')
    }

    async openLeadModal() {
        await this.page.getByRole('button', { name: /Aperte o play/ }).click()

        await expect(this.modalFila.titulo).toHaveText('Fila de espera')
    }
}
