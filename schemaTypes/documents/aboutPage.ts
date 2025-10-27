import { defineType, defineField } from 'sanity'

export const aboutPage = defineType({
    name: 'aboutPage',
    title: 'About Page',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Page Title',
            type: 'string',
            initialValue: 'About Us',
        }),
        defineField({
            name: 'sections',
            title: 'Page Sections',
            type: 'array',
            of: [
                { type: 'heroSection' }, // Reused here, but editors can choose “Minimal Hero”
                { type: 'whoWeAreSection' },
                { type: 'valueSection' },
                { type: 'ministersSection' },
            ],
            options: { sortable: true },
        }),
    ],
})
