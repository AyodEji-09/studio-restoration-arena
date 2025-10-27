import { defineType, defineField } from 'sanity'

export const contactSection = defineType({
    name: 'contactSection',
    title: 'Contact Section',
    type: 'object',
    fields: [
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
        }),
        defineField({
            name: 'contacts',
            title: 'Contact Information',
            type: 'array',
            of: [{ type: 'contactItem' }],
            validation: (Rule) => Rule.required().min(1).max(3).warning('Add up to 3 contact items.'),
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
            title: 'heading',
            media: 'image',
        },
        prepare({ title, media }) {
            return {
                title: title || 'Contact Section',
                subtitle: 'Contact details and image',
                media,
            }
        },
    },
})
