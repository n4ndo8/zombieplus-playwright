const { test, expect } = require('../support/index')
const { verificarTitulos } = require('../support/verificarTitulos')
const data = require('../support/fixtures/tvshows.json')
const { executeSQL } = require('../support/database')

test.beforeEach(async () => {
    await executeSQL('DELETE FROM tvshows')
})

test('deve poder cadastrar uma nova série', async ({ page }) => {
    const tvshow = data.create

    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.tvshows.goList()
    await page.tvshows.create(tvshow)
    await expect(page.popup.mensagem).toContainText(`A série '${tvshow.title}' foi adicionada ao catálogo.`)
    await page.popup.close()
    await verificarTitulos(page.tvshows.lista, [tvshow.title])
})

test('deve poder remover uma série', async ({ page, request }) => {
    const tvshow = data.to_remove
    await request.api.setToken()
    await request.api.postTvShow(tvshow)

    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.tvshows.goList()
    await page.tvshows.remove(tvshow.title)
    await expect(page.popup.mensagem).toContainText('Série removida com sucesso.')
    await page.popup.close()
    await expect(page.tvshows.lista.linhaPorTitulo(tvshow.title)).toHaveCount(0)
})

test('não deve cadastrar série quando o título é duplicado', async ({ page, request }) => {
    const tvshow = data.duplicate
    await request.api.setToken()
    await request.api.postTvShow(tvshow)

    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.tvshows.goList()
    await page.tvshows.create(tvshow)
    await expect(page.popup.mensagem).toContainText(
        `O título '${tvshow.title}' já consta em nosso catálogo. Por favor, verifique se há necessidade de atualizações ou correções para este item.`
    )
})

test('não deve cadastrar série quando os campos obrigatórios não são preenchidos', async ({ page }) => {
    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.tvshows.goList()
    await page.tvshows.goForm()
    await page.tvshows.submit()
    await expect(page.tvshows.alertas).toHaveText([
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório (apenas números)'
    ])
})

test('deve realizar busca de séries pelo termo zumbi', async ({ page, request }) => {
    const tvshows = data.search
    await request.api.setToken()
    for (const tvshow of tvshows.data) {
        await request.api.postTvShow(tvshow)
    }

    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.tvshows.goList()
    await verificarTitulos(page.tvshows.lista, tvshows.data.map(tvshow => tvshow.title))
    await page.tvshows.lista.buscar(tvshows.input)
    await verificarTitulos(page.tvshows.lista, tvshows.outputs)
})
