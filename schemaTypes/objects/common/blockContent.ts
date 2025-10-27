import { defineType } from 'sanity'

export const blockContent = defineType({
    name: 'blockContent',
    title: 'Block Content',
    type: 'array',
    of: [
        {
            type: 'block',
            styles: [
                { title: 'Normal', value: 'normal' },
                { title: 'Heading', value: 'h3' },
                { title: 'Quote', value: 'blockquote' },
            ],
            lists: [{ title: 'Bullet', value: 'bullet' }],
            marks: {
                decorators: [
                    { title: 'Strong', value: 'strong' },
                    { title: 'Emphasis', value: 'em' },
                ],
                annotations: [
                    {
                        name: 'link',
                        title: 'URL',
                        type: 'object',
                        fields: [{ name: 'href', title: 'URL', type: 'url' }],
                    },
                ],
            },
        },
    ],
})
