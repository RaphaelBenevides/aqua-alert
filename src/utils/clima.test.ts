import { describe, expect, it } from 'vitest'
import { BAIRROS, converterParaMmPorHora, descreverTempo, encontrarBairro } from './clima'

describe('encontrarBairro', () => {
    it('encontra o bairro pelo nome', () => {
        expect(encontrarBairro('Ipiranga').nome).toBe('Ipiranga')
    })

    it('volta para o primeiro bairro quando o nome não existe', () => {
        expect(encontrarBairro('Bairro Inexistente')).toBe(BAIRROS[0])
    })
})

describe('converterParaMmPorHora', () => {
    it('converte a chuva de 15 minutos da Open-Meteo para mm/h', () => {
        expect(converterParaMmPorHora(2.5)).toBe(10)
        expect(converterParaMmPorHora(0)).toBe(0)
    })
})

describe('descreverTempo', () => {
    it('traduz os códigos de tempo da Open-Meteo', () => {
        expect(descreverTempo(0)).toBe('Céu limpo')
        expect(descreverTempo(63)).toBe('Chuva')
        expect(descreverTempo(95)).toBe('Tempestade')
    })
})
