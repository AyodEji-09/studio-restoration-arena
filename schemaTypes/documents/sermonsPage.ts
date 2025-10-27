import { defineType, defineField } from 'sanity'

export const sermonsPage = defineType({
    name: 'sermonsPage',
    title: 'Sermons Page',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Page Title',
            type: 'string',
            initialValue: 'Sermons',
        }),
        defineField({
            name: 'hero',
            title: 'Hero Section',
            type: 'heroSection',
        }),
        defineField({
            name: 'introText',
            title: 'Intro Text',
            type: 'text',
            rows: 3,
            description: 'Short introduction at the top of the sermons page.',
        }),
        defineField({
            name: 'featuredSermon',
            title: 'Featured Sermon',
            type: 'reference',
            to: [{ type: 'sermon' }],
            description: 'Highlight one sermon on top of the page.',
        }),
    ],
    preview: {
        select: { title: 'title', subtitle: 'featuredSermon.title' },
        prepare({ title, subtitle }) {
            return {
                title: title || 'Sermons Page',
                subtitle: subtitle ? `Featured: ${subtitle}` : 'No featured sermon set',
            }
        },
    },
})
