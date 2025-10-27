import { defineType, defineField } from 'sanity'

export const footer = defineType({
    name: 'footer',
    title: 'Footer',
    type: 'document',
    fields: [
        // === BRAND COLUMN ===
        defineField({
            name: 'brand',
            title: 'Brand Section',
            type: 'object',
            fields: [
                defineField({
                    name: 'logo',
                    title: 'Logo',
                    type: 'image',
                    options: { hotspot: true },
                }),
                defineField({
                    name: 'description',
                    title: 'Description',
                    type: 'text',
                    rows: 3,
                }),
                defineField({
                    name: 'cta',
                    title: 'Call to Action',
                    type: 'object',
                    fields: [
                        defineField({ name: 'label', title: 'Label', type: 'string' }),
                        defineField({ name: 'href', title: 'Link URL', type: 'string' }),
                    ],
                }),
            ],
            preview: {
                select: { title: 'description', media: 'logo' },
                prepare({ title, media }) {
                    return {
                        title: 'Brand Section',
                        subtitle: title ? title.slice(0, 60) : 'No description added',
                        media,
                    }
                },
            },
        }),

        // === QUICK LINKS COLUMN ===
        defineField({
            name: 'quickLinks',
            title: 'Quick Links',
            type: 'array',
            of: [
                defineField({
                    name: 'link',
                    title: 'Link',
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
                            title: 'URL',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                    ],
                    preview: {
                        select: { title: 'label', subtitle: 'href' },
                    },
                }),
            ],
            options: { layout: 'tags' },
        }),

        // === CONNECT COLUMN ===
        defineField({
            name: 'connect',
            title: 'Connect Section',
            type: 'array',
            of: [
                defineField({
                    name: 'socialLink',
                    title: 'Social Link',
                    type: 'object',
                    fields: [
                        defineField({ name: 'platform', title: 'Platform', type: 'string' }),
                        defineField({ name: 'icon', title: 'Icon', type: 'image' }),
                        defineField({ name: 'href', title: 'Profile URL', type: 'url' }),
                    ],
                    preview: {
                        select: { title: 'platform', media: 'icon' },
                    },
                }),
            ],
        }),

        // === CONTACT COLUMN ===
        defineField({
            name: 'contact',
            title: 'Contact Section',
            type: 'array',
            of: [{ type: 'contactItem' }], // ✅ Reuse the contact object you created earlier
            validation: (Rule) => Rule.required().min(1),
        }),

        // === COPYRIGHT / FOOTER BOTTOM ===
        defineField({
            name: 'copyright',
            title: 'Copyright Text',
            type: 'string',
        }),
    ],

    preview: {
        prepare() {
            return {
                title: 'Footer',
                subtitle: 'Global footer configuration',
            }
        },
    },
})
