import { defineType, defineField } from 'sanity'

export const whoWeAreSection = defineType({
    name: 'whoWeAreSection',
    title: 'Who We Are Section',
    type: 'object',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
        }),
        defineField({
            name: 'message',
            title: 'Message',
            type: 'blockContent',
        }),
        defineField({
            name: 'cta',
            title: 'Call to Action',
            type: 'object',
            fields: [
                { name: 'label', title: 'Button Label', type: 'string' },
                { name: 'link', title: 'Button Link', type: 'string' },
            ],
        }),
        defineField({
            name: 'image',
            title: 'Image',
            type: 'image',
            options: { hotspot: true },
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'heading',
            media: 'image',
        },
        prepare({ title, subtitle, media }) {
            return {
                title: title || 'Who We Are Section',
                subtitle: subtitle || '',
                media,
            }
        },
    },
})
