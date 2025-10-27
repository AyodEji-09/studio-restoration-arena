import { defineType, defineField } from 'sanity'

export const welcomeSection = defineType({
    name: 'welcomeSection',
    title: 'Welcome Section',
    type: 'object',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'subtext',
            title: 'Subtext',
            type: 'text',
        }),
        defineField({
            name: 'images',
            title: 'Images (3 max)',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
            validation: (Rule) => Rule.max(3),
        }),
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
        }),
        defineField({
            name: 'message',
            title: 'Welcome Message',
            type: 'blockContent',
        }),
        defineField({
            name: 'pastorName',
            title: 'Pastor’s Name',
            type: 'pastor',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'pastorName',
            media: 'images.0',
        },
        prepare({ title, subtitle, media }) {
            return {
                title: title || 'Welcome Section',
                subtitle: subtitle ? `From ${subtitle}` : 'No pastor name set',
                media,
            }
        },
    },
})
