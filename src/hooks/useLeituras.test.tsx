import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type Leitura from '../models/Leitura'
import { buscar } from '../services/Service'
import useLeituras from './useLeituras'

vi.mock('../services/Service', () => ({
    buscar: vi.fn(),
    deletar: vi.fn()
}))

function leitura(id: string, nivelAgua: number, chuva: number): Leitura {
    return { id, local: `Ponto ${id}`, bairro: 'Ipiranga', nivelAgua, chuva, dataHora: '', observacao: '' }
}

const leituras = [leitura('1', 30, 5), leitura('2', 70, 10), leitura('3', 120, 5)]

describe('useLeituras', () => {
    beforeEach(() => {
        vi.mocked(buscar).mockReset()
    })

    it('carrega as leituras e monta o resumo por estado', async () => {
        vi.mocked(buscar).mockImplementation(async (_url, setDados) => setDados(leituras))

        const { result } = renderHook(() => useLeituras())

        await waitFor(() => expect(result.current.isLoading).toBe(false))
        expect(result.current.resumo).toEqual({ total: 3, normal: 1, atencao: 1, perigo: 1 })
        expect(result.current.ultimaLeitura?.id).toBe('3')
    })

    it('filtra a lista pelo estado escolhido', async () => {
        vi.mocked(buscar).mockImplementation(async (_url, setDados) => setDados(leituras))

        const { result } = renderHook(() => useLeituras())
        await waitFor(() => expect(result.current.isLoading).toBe(false))

        act(() => result.current.setFiltro('Perigo'))

        expect(result.current.leiturasFiltradas.map(l => l.id)).toEqual(['3'])
    })

    it('mostra uma mensagem de erro quando a API falha', async () => {
        vi.mocked(buscar).mockRejectedValue(new Error('sem conexão'))

        const { result } = renderHook(() => useLeituras())

        await waitFor(() => expect(result.current.isLoading).toBe(false))
        expect(result.current.erro).toMatch(/Não foi possível carregar/)
        expect(result.current.resumo.total).toBe(0)
    })
})
