// /schemas/objects/whoWeAreSection.ts
import { defineType, defineField } from 'sanity'

export const whoWeAreSectionAbout = defineType({
    name: 'whoWeAreSectionAbout',
    title: 'Who We Are Section',
    type: 'object',
    fields: [
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
            validation: (Rule) => Rule.required().error('A heading is required'),
        }),
        defineField({
            name: 'content',
            title: 'Content',
            type: 'blockContent',
            description: 'Main descriptive text for the section.',
            validation: (Rule) => Rule.required().error('Please provide some content'),
        }),
    ],
    preview: {
        select: {
            title: 'heading',
            subtitle: 'content.0.children.0.text',
        },
        prepare({ title, subtitle }) {
            return {
                title: title || 'Who We Are Section',
                subtitle: subtitle ? `${subtitle.slice(0, 60)}...` : '',
            }
        },
    },
})
