const { expect } = require('@playwright/test')

export async function verificarTitulos(lista, titulos) {
    await expect(lista.linhas).toHaveCount(titulos.length)
    for (const titulo of titulos) {
        await expect(lista.linhaPorTitulo(titulo)).toBeVisible()
    }
}
