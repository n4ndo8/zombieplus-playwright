const { test, expect } = require('../support/index')
const { verificarTitulos } = require('../support/verificarTitulos')
const data = require('../support/fixtures/movies.json')
const { executeSQL } = require('../support/database')
const { request } = require('node:http')

test.beforeEach(async () => {
    await executeSQL('DELETE from movies')
})

test('deve poder cadastrar um novo filme', async ({ page }) => {
    const movie = data.create

    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.movies.create(movie)
    await expect(page.popup.mensagem).toContainText(`O filme '${movie.title}' foi adicionado ao catálogo.`)
})

test('deve poder remover um filme', async ({ page, request }) => {
    const movie = data.to_remove
    await request.api.setToken()
    await request.api.postMovie(movie)

    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.movies.remove(movie.title)
    await expect(page.popup.mensagem).toContainText('Filme removido com sucesso.')
})

test('não deve cadastrar quando o titulo é duplicado', async ({ page, request }) => {
    const movie = data.duplicate
    await request.api.setToken()
    await request.api.postMovie(movie)

    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.movies.create(movie)
    await expect(page.popup.mensagem).toContainText(
        `O título '${movie.title}' já consta em nosso catálogo. Por favor, verifique se há necessidade de atualizações ou correções para este item.`
    )
})

test('não deve cadastrar quando os campos obrigatórios não são preenchidos', async ({ page }) => {
    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await page.movies.goForm()
    await page.movies.submit()

    await expect(page.movies.alertas).toHaveText([
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório'
    ])
})

test('deve realizar busca pelo termo zumbi', async ({ page, request }) => {
    const movies = data.search

    await request.api.setToken()

    for (const movie of movies.data) {
        await request.api.postMovie(movie)
    }

    await page.login.entrarComo('admin@zombieplus.com', 'pwd123')
    await verificarTitulos(page.movies.lista, movies.data.map(movie => movie.title))
    await page.movies.lista.buscar(movies.input)
    await verificarTitulos(page.movies.lista, movies.outputs)
})
