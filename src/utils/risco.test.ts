import { describe, expect, it } from 'vitest'
import type Leitura from '../models/Leitura'
import { classificarRisco, orientacao, respostaDoSistema, validarLeitura } from './risco'

const leituraValida: Leitura = {
    id: '',
    local: 'Rio Tamanduateí',
    bairro: 'Cambuci',
    nivelAgua: 30,
    chuva: 5,
    dataHora: '',
    observacao: ''
}

describe('classificarRisco', () => {
    it('é Normal abaixo dos dois limites de atenção', () => {
        expect(classificarRisco(49, 19)).toBe('Normal')
    })

    it('é Atenção a partir de 50 cm de água ou 20 mm/h de chuva', () => {
        expect(classificarRisco(50, 0)).toBe('Atenção')
        expect(classificarRisco(0, 20)).toBe('Atenção')
    })

    it('é Perigo a partir de 100 cm de água ou 50 mm/h de chuva', () => {
        expect(classificarRisco(100, 0)).toBe('Perigo')
        expect(classificarRisco(0, 50)).toBe('Perigo')
    })

    it('usa o pior caso quando água e chuva apontam estados diferentes', () => {
        expect(classificarRisco(10, 60)).toBe('Perigo')
        expect(classificarRisco(70, 5)).toBe('Atenção')
    })
})

describe('resposta e orientação ao morador', () => {
    it('cada estado tem a sua resposta do sistema', () => {
        expect(respostaDoSistema('Normal')).toBe('Monitoramento')
        expect(respostaDoSistema('Atenção')).toBe('Aviso preventivo')
        expect(respostaDoSistema('Perigo')).toBe('Alerta de risco')
    })

    it('em Perigo a orientação indica a Defesa Civil', () => {
        expect(orientacao('Perigo')).toContain('199')
    })
})

describe('validarLeitura', () => {
    it('aceita uma leitura válida', () => {
        expect(validarLeitura(leituraValida)).toBe('')
    })

    it('recusa local ou bairro com menos de 3 letras', () => {
        expect(validarLeitura({ ...leituraValida, local: 'Ab' })).toMatch(/local/)
        expect(validarLeitura({ ...leituraValida, bairro: 'Ab' })).toMatch(/bairro/)
    })

    it('não aceita texto feito só de espaços', () => {
        expect(validarLeitura({ ...leituraValida, local: '     ' })).toMatch(/local/)
    })

    it('recusa valores fora das faixas do sensor', () => {
        expect(validarLeitura({ ...leituraValida, nivelAgua: -1 })).toMatch(/nível/)
        expect(validarLeitura({ ...leituraValida, nivelAgua: 501 })).toMatch(/nível/)
        expect(validarLeitura({ ...leituraValida, chuva: 301 })).toMatch(/chuva/)
    })
})
