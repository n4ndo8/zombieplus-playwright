const { test, expect } = require('../support');
const { faker } = require('@faker-js/faker')

const { executeSQL } = require('../support/database')

test.beforeAll(async () => {
    await executeSQL('DELETE from leads')
})

test('deve cadastrar um lead na fila de espera', async ({ page }) => {
  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()

  await page.leads.visit()
  await page.leads.openLeadModal()
  await page.leads.modalFila.enviar(leadName, leadEmail)

  const message = 'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato.'
  await expect(page.popup.mensagem).toContainText(message)
});

test('não deve cadastrar quando o email ja existe', async ({ page, request }) => {
  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()

  const newLead = await request.post(process.env.BASE_API + '/leads', {
    data: {
      name: leadName,
      email: leadEmail
    }
  })

  expect(newLead.ok()).toBeTruthy()

  await page.leads.visit()
  await page.leads.openLeadModal()
  await page.leads.modalFila.enviar(leadName, leadEmail)

  const message = 'Verificamos que o endereço de e-mail fornecido já consta em nossa lista de espera. Isso significa que você está um passo mais perto de aproveitar nossos serviços.'
  await expect(page.popup.mensagem).toContainText(message)
});


test('não deve cadastrar com email incorreto', async ({ page }) => {
  await page.leads.visit()
  await page.leads.openLeadModal()
  await page.leads.modalFila.enviar('Fernando Andrade', 'n4ndo8.com.br')

  await expect(page.leads.modalFila.alertas).toHaveText('Email incorreto')
});

test('não deve cadastrar quando o nome não é preenchido', async ({ page }) => {
  await page.leads.visit()
  await page.leads.openLeadModal()
  await page.leads.modalFila.enviar('', 'n4ndo8@example.com')

  await expect(page.leads.modalFila.alertas).toHaveText('Campo obrigatório')
});


test('não deve cadastrar quando o email não é preenchido', async ({ page }) => {
  await page.leads.visit()
  await page.leads.openLeadModal()
  await page.leads.modalFila.enviar('Fernando Andrade', '')

  await expect(page.leads.modalFila.alertas).toHaveText('Campo obrigatório')
});

test('não deve cadastrar quando nenhum campo é preenchido', async ({ page }) => {
  await page.leads.visit()
  await page.leads.openLeadModal()
  await page.leads.modalFila.enviar('', '')

  await expect(page.leads.modalFila.alertas).toHaveText([
    'Campo obrigatório',
    'Campo obrigatório'
  ])
});
