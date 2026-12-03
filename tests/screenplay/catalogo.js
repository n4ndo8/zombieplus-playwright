const { Ability, Interaction, Question, Task } = require('@serenity-js/core')
const { Api } = require('../support/api')
const { Login } = require('../actions/Login')
const { ListaCatalogo } = require('../actions/ListaCatalogo')

class UsarApiDoCatalogo extends Ability {
    constructor(request) {
        super()
        this.api = new Api(request)
    }
}

class NavegarNoCatalogo extends Ability {
    constructor(page) {
        super()
        this.login = new Login(page)
        this.lista = new ListaCatalogo(page)
    }
}

function prepararCatalogo(filmes) {
    return Task.where('#actor prepara o catálogo de filmes',
        Interaction.where('#actor autentica a API', ator =>
            ator.abilityTo(UsarApiDoCatalogo).api.setToken()),
        ...filmes.map(filme => Interaction.where(`#actor cadastra o filme ${filme.title}`, ator =>
            ator.abilityTo(UsarApiDoCatalogo).api.postMovie(filme)))
    )
}

function entrarNoCatalogo(email, senha) {
    return Interaction.where('#actor entra no catálogo', ator =>
        ator.abilityTo(NavegarNoCatalogo).login.entrarComo(email, senha))
}

function buscarNoCatalogo(termo) {
    return Task.where(`#actor pesquisa por "${termo}" no catálogo`,
        Interaction.where('#actor envia a busca', ator =>
            ator.abilityTo(NavegarNoCatalogo).lista.buscar(termo))
    )
}

function titulosExibidos() {
    return Question.about('os títulos exibidos no catálogo', async ator => {
        const { linhas } = ator.abilityTo(NavegarNoCatalogo).lista
        const titulos = []
        for (const linha of await linhas.all()) {
            const capa = linha.getByRole('img')
            // Uma linha oculta ou sem título também conta como resultado inesperado.
            const nomes = await capa.evaluateAll(imagens => imagens.map(imagem => imagem.alt))
            titulos.push(await linha.isVisible() && nomes.length === 1 ? nomes[0] : null)
        }
        return titulos
    })
}

module.exports = {
    UsarApiDoCatalogo, NavegarNoCatalogo, prepararCatalogo,
    entrarNoCatalogo, buscarNoCatalogo, titulosExibidos
}
