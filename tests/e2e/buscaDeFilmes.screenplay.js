const { test, expect } = require('@serenity-js/playwright-test')
const { search: busca } = require('../support/fixtures/movies.json')
const {
    UsarApiDoCatalogo, NavegarNoCatalogo, prepararCatalogo,
    entrarNoCatalogo, buscarNoCatalogo, titulosExibidos
} = require('../screenplay/catalogo')

async function esperarTitulos(ator, esperados) {
    await expect.poll(async () => {
        const titulos = await ator.answer(titulosExibidos())
        return titulos.sort()
    }).toEqual([...esperados].sort())
}

function registrarBuscaDeFilmes() {
    test('deve realizar busca pelo termo zumbi', async ({ actorCalled, page, request }) => {
        const preparador = actorCalled('Preparador do catálogo').whoCan(new UsarApiDoCatalogo(request))
        const administrador = actorCalled('Administrador').whoCan(new NavegarNoCatalogo(page))

        await preparador.attemptsTo(prepararCatalogo(busca.data))
        await administrador.attemptsTo(entrarNoCatalogo('admin@zombieplus.com', 'pwd123'))
        await esperarTitulos(administrador, busca.data.map(filme => filme.title))

        await administrador.attemptsTo(buscarNoCatalogo(busca.input))
        await esperarTitulos(administrador, busca.outputs)
    })
}

module.exports = { registrarBuscaDeFilmes }
