import { defineType, defineField } from 'sanity'

export const ministersSection = defineType({
    name: 'ministersSection',
    title: 'Ministers Section',
    type: 'object',
    fields: [
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
            validation: (Rule) => Rule.required().error('A heading is required'),
        }),
        defineField({
            name: 'subtext',
            title: 'Subtext',
            type: 'text',
            description: 'Short introductory text before listing the ministers.',
        }),
        defineField({
            name: 'ministers',
            title: 'Ministers',
            type: 'array',
            of: [{ type: 'pastor' }],
            validation: (Rule) =>
                Rule.min(1).error('At least one minister should be added.'),
        }),
    ],
    preview: {
        select: {
            title: 'heading',
            subtitle: 'subtext',
            media: 'ministers.0.image',
        },
        prepare({ title, subtitle, media }) {
            return {
                title: title || 'Ministers Section',
                subtitle: subtitle ? subtitle.slice(0, 80) : 'List of ministers',
                media,
            }
        },
    },
})
