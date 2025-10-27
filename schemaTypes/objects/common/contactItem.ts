import { defineType, defineField } from 'sanity'

export const contactItem = defineType({
    name: 'contactItem',
    title: 'Contact Item',
    type: 'object',
    fields: [
        defineField({
            name: 'icon',
            title: 'Icon',
            type: 'image',
            options: { hotspot: true },
            description: 'Icon representing this contact method (e.g., phone, email, map pin)',
        }),
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            description: 'E.g., "Email Us" or "Visit Us"',
        }),
        defineField({
            name: 'description',
            title: 'Description / Detail',
            type: 'string',
            description: 'E.g., "info@yourchurch.org" or "123 Main Street, Springfield"',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'description',
            media: 'icon',
        },
    },
})
