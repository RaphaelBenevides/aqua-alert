import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BadgeStatus from './BadgeStatus'

describe('BadgeStatus', () => {
    it('mostra o estado com a cor de perigo', () => {
        render(<BadgeStatus status="Perigo" />)
        expect(screen.getByText('Perigo')).toHaveClass('text-red-300')
    })

    it('usa a cor de normal para estados conhecidos como seguros', () => {
        render(<BadgeStatus status="Normal" />)
        expect(screen.getByText('Normal')).toHaveClass('text-emerald-300')
    })
})
