import { defineType, defineField } from 'sanity'

export const valueSection = defineType({
    name: 'valueSection',
    title: 'Values Section',
    type: 'object',
    fields: [
        defineField({
            name: 'title',
            title: 'Section Title',
            type: 'string',
        }),
        defineField({
            name: 'values',
            title: 'Values',
            type: 'array',
            of: [{ type: 'valueCard' }],
            validation: (Rule) => Rule.max(3).warning('You can only add up to 3 value cards.'),
        }),
    ],
    preview: {
        select: {
            title: 'title',
            media: 'values.0.icon',
        },
        prepare({ title, media }) {
            return {
                title: title || 'Values Section',
                subtitle: '3 Value Cards',
                media,
            }
        },
    },
})
