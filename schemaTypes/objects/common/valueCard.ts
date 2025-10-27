import { defineType, defineField } from 'sanity'

export const valueCard = defineType({
    name: 'valueCard',
    title: 'Value Card',
    type: 'object',
    fields: [
        defineField({
            name: 'icon',
            title: 'Icon',
            type: 'image',
            description: 'Upload an icon or small image representing this value.',
            options: { hotspot: true },
        }),
        defineField({
            name: 'color',
            title: 'Icon Color',
            type: 'color', // 👈 Now uses the color picker
            description: 'Pick a color to apply to the icon.',
            options: {
                disableAlpha: true, // optional
                colorList: [
                    { title: 'Primary Blue', value: '#0055FF' },
                    { title: 'Secondary Orange', value: '#FF9900' },
                    { title: 'Accent Green', value: '#00CC88' },
                ],
            },
        }),
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
        }),
        defineField({
            name: 'text',
            title: 'Description',
            type: 'text',
        }),
    ],
    preview: {
        select: {
            title: 'heading',
            subtitle: 'text',
            media: 'icon',
        },
        prepare({ title, subtitle, media }) {
            return {
                title: title || 'Value Card',
                subtitle: subtitle ? subtitle.slice(0, 60) + '…' : '',
                media,
            }
        },
    },
})
