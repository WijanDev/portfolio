import { describe, it, expect, vi } from 'vitest'

type ServerFnCall = { options: unknown; validator: unknown; handler: unknown }

const { calls } = vi.hoisted(() => ({ calls: [] as ServerFnCall[] }))

// createServerFn runs on import; record how sendEmail wires its validator and handler
vi.mock('@tanstack/react-start', () => ({
    createServerFn: (options: unknown) => ({
        validator: (validator: unknown) => ({
            handler: (handler: unknown) => {
                const fn: ServerFnCall = { options, validator, handler }
                calls.push(fn)
                return fn
            },
        }),
    }),
}))

import { sendEmail } from '@/server/send-email'
import { contactSchema, emailHandler } from '@/server/email-service'

describe('sendEmail Definition', () => {
    it('is defined', () => {
        expect(sendEmail).toBeDefined()
    })

    it('is a POST server function validated with contactSchema and handled by emailHandler', () => {
        expect(calls).toHaveLength(1)
        expect(calls[0].options).toEqual({ method: 'POST' })
        expect(calls[0].validator).toBe(contactSchema)
        expect(calls[0].handler).toBe(emailHandler)
    })
})
