import { defineType, defineField } from 'sanity'

export const pastor = defineType({
    name: 'pastor',
    title: 'Pastor',
    type: 'object',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
        }),
        defineField({
            name: 'title',
            title: 'Title / Position',
            type: 'string',
        }),
        defineField({
            name: 'image',
            title: 'Photo',
            type: 'image',
            options: { hotspot: true },
        }),
    ],
    preview: {
        select: { title: 'name', subtitle: 'title', media: 'image' },
    },
})
