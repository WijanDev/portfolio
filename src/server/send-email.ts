import { createServerFn } from '@tanstack/react-start'
import { contactSchema, emailHandler } from './email-service'

export const sendEmail = createServerFn({ method: "POST" })
    .validator(contactSchema)
    .handler(emailHandler)
