// /schemas/objects/heroSection.ts
import { defineType, defineField } from 'sanity'

export const heroSection = defineType({
    name: 'heroSection',
    title: 'Hero Section',
    type: 'object',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            description: 'A small title or label (e.g., "Welcome" or "About Us").',
        }),
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
            description: 'Main heading or tagline.',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'subtext',
            title: 'Subtext',
            type: 'text',
            hidden: ({ parent }) => parent?.layoutVariant === 'minimal',
            rows: 3,
            description: 'Optional supporting text.',
        }),
        defineField({
            name: 'cta',
            title: 'CTA (Button / Link)',
            type: 'object',
            hidden: ({ parent }) => parent?.layoutVariant === 'minimal',
            fields: [
                defineField({
                    name: 'label',
                    title: 'Label',
                    type: 'string',
                }),
                defineField({
                    name: 'url',
                    title: 'URL',
                    type: 'string',
                }),
            ],
            options: { collapsible: true, collapsed: true },
        }),
        defineField({
            name: 'images',
            title: 'Images',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
            description:
                'For Home Page, use multiple images for a carousel. For other pages, add just one image.',
            validation: (Rule) =>
                Rule.required().min(1).warning('At least one image is recommended.'),
        }),
        defineField({
            name: 'layoutVariant',
            title: 'Layout Variant',
            type: 'string',
            options: {
                list: [
                    { title: 'Full Hero (Home Page)', value: 'full' },
                    { title: 'Minimal Hero (Inner Pages)', value: 'minimal' },
                ],
                layout: 'radio',
                direction: 'horizontal',
            },
            initialValue: 'full',
            description:
                'Use “Full Hero” for the homepage and “Minimal Hero” for inner pages like About or Contact.',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'heading',
            media: 'images.0',
        },
        prepare({ title, subtitle, media }) {
            return {
                title: title || 'Hero Section',
                subtitle,
                media,
            }
        },
    },
})
