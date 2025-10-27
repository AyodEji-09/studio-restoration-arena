import { defineType, defineField } from 'sanity'

export const navigation = defineType({
    name: 'navigation',
    title: 'Navigation',
    type: 'document',
    fields: [
        defineField({
            name: 'logo',
            title: 'Logo',
            type: 'image',
            options: { hotspot: true },
        }),
        defineField({
            name: 'links',
            title: 'Navigation Links',
            type: 'array',
            of: [
                defineField({
                    name: 'navItem',
                    title: 'Navigation Item',
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'label',
                            title: 'Label',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'href',
                            title: 'Link URL',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'subLinks',
                            title: 'Dropdown Links',
                            type: 'array',
                            of: [
                                defineField({
                                    name: 'subLink',
                                    title: 'Sub Link',
                                    type: 'object',
                                    fields: [
                                        defineField({ name: 'label', title: 'Label', type: 'string' }),
                                        defineField({ name: 'href', title: 'Link URL', type: 'string' }),
                                    ],
                                }),
                            ],
                            // Removed invalid 'collapsible' property
                        }),
                    ],
                    preview: {
                        select: { title: 'label', subtitle: 'href' },
                    },
                }),
            ],
        }),
        defineField({
            name: 'cta',
            title: 'Call To Action',
            type: 'object',
            fields: [
                defineField({ name: 'label', title: 'Label', type: 'string' }),
                defineField({ name: 'href', title: 'Link URL', type: 'string' }),
            ],
        }),
    ],
    preview: {
        select: { title: 'links.0.label' },
        prepare({ title }) {
            return {
                title: 'Navigation',
                subtitle: title ? `First link: ${title}` : 'No links added yet',
            }
        },
    },
})
