export default {
    name: 'getInvolvedPage',
    title: 'Get Involved Page',
    type: 'document',
    fields: [
        {
            name: 'heroImage',
            title: 'Hero Image',
            type: 'image',
            options: { hotspot: true },
        },
        {
            name: 'heroTitle',
            title: 'Hero Title',
            type: 'string',
        },
        {
            name: 'heroSubtext',
            title: 'Hero Subtext',
            type: 'string',
        },
        {
            name: 'headline',
            title: 'Headline',
            type: 'string',
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
        },
        {
            name: 'cards',
            title: 'Cards',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', title: 'Title', type: 'string' },
                        { name: 'btnText', title: 'Button Text', type: 'string' },
                        { name: 'url', title: 'URL', type: 'string' },
                        {
                            name: 'image',
                            title: 'Image',
                            type: 'image',
                            options: { hotspot: true },
                        },
                    ],
                },
            ],
        },
    ],
}
