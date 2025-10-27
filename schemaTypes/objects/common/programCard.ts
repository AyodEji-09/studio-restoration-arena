import { defineType, defineField } from 'sanity'

export const programCard = defineType({
    name: 'programCard',
    title: 'Program Card',
    type: 'object',
    fields: [
        defineField({
            name: 'icon',
            title: 'Icon',
            type: 'image',
            description: 'Upload an icon or graphic representing this program/event.',
            options: { hotspot: true },
        }),
        defineField({
            name: 'programTitle',
            title: 'Program Title',
            type: 'string',
        }),
        defineField({
            name: 'details',
            title: 'Program Details',
            type: 'array',
            of: [{ type: 'string' }],
            description: 'Add multiple lines of details, such as timings or activities.',
        }),
    ],
    preview: {
        select: {
            title: 'programTitle',
            subtitle: 'details.0',
            media: 'icon',
        },
        prepare({ title, subtitle, media }) {
            return {
                title: title || 'Program Card',
                subtitle: subtitle || 'No details yet',
                media,
            }
        },
    },
})
