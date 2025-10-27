import { defineType, defineField } from 'sanity'

export const programsSection = defineType({
    name: 'programsSection',
    title: 'Programs / Events Section',
    type: 'object',
    fields: [
        defineField({
            name: 'title',
            title: 'Section Title',
            type: 'string',
        }),
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
        }),
        defineField({
            name: 'programs',
            title: 'Programs',
            type: 'array',
            of: [{ type: 'programCard' }],
            validation: (Rule) => Rule.required().min(1).warning('Add at least one program'),
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'heading',
            media: 'programs.0.icon',
        },
        prepare({ title, subtitle, media }) {
            return {
                title: title || 'Programs / Events Section',
                subtitle: subtitle || '',
                media,
            }
        },
    },
})
