const { test, expect } = require('../support/index')

test('deve logar como administrador', async ({page}) => {
    await page.login.visit()
    await page.login.submit('admin@zombieplus.com', 'pwd123')
    await expect(page.login.usuarioLogado).toHaveText('Olá, Admin')
})

test('não deve logar com senha incorreta', async ({page}) => {
    await page.login.visit()
    await page.login.submit('admin@zombieplus.com', 'abc123')

    const message = 'Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'
    await expect(page.popup.mensagem).toContainText(message)
})

test('não deve logar quando email é invalido', async ({page}) => {
    await page.login.visit()
    await page.login.submit('www.237.com.br', 'abc123')
    await expect(page.login.alertas).toHaveText('Email incorreto')
})

test('não deve logar quando o email não é preenchido', async ({page}) => {
    await page.login.visit()
    await page.login.submit('', 'abc123')
    await expect(page.login.alertas).toHaveText('Campo obrigatório')
})

test('não deve logar quando a senha não é preenchida', async ({page}) => {
    await page.login.visit()
    await page.login.submit('n4ndo8@example.com', '')
    await expect(page.login.alertas).toHaveText('Campo obrigatório')
})

test('não deve logar quando nenhum campo é preenchido', async ({page}) => {
    await page.login.visit()
    await page.login.submit('', '')
    await expect(page.login.alertas).toHaveText(['Campo obrigatório', 'Campo obrigatório'])
})
