const { expect } = require('@playwright/test')
const { ListaCatalogo } = require('./ListaCatalogo')

export class TvShows {
    constructor(page) {
        this.page = page
        this.lista = new ListaCatalogo(page)
        this.alertas = page.locator('.alert')
    }

    async goList() {
        await this.page.locator('a[href="/admin/tvshows"]').click()
        await expect(this.page.getByRole('heading', { name: 'Séries de TV', exact: true })).toBeVisible()
    }

    async goForm() {
        await this.page.locator('a[href="/admin/tvshows/register"]').click()
    }

    async submit() {
        await this.page.getByRole('button', { name: 'Cadastrar' }).click()
    }

    async create(tvshow) {
        await this.goForm()
        await this.page.getByLabel('Titulo da série').fill(tvshow.title)
        await this.page.getByLabel('Sinopse').fill(tvshow.overview)
        await this.page.locator('#select_company_id .react-select__indicator').click()
        await this.page.locator('.react-select__option').getByText(tvshow.company, { exact: true }).click()
        await this.page.locator('#select_year .react-select__indicator').click()
        await this.page.locator('.react-select__option').getByText(String(tvshow.release_year), { exact: true }).click()
        await this.page.getByLabel('Temporadas').fill(String(tvshow.seasons))
        await this.page.locator('input[name=cover]').setInputFiles('tests/support/fixtures' + tvshow.cover)
        if (tvshow.featured) {
            await this.page.locator('.featured .react-switch').click()
        }
        await this.submit()
    }

    async remove(title) {
        await this.lista.linhaPorTitulo(title).getByRole('button').click()
        await this.page.locator('.confirm-removal').click()
    }

}
