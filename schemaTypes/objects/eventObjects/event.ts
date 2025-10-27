import { defineType, defineField } from 'sanity'

export const event = defineType({
    name: 'event',
    title: 'Event',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'date',
            title: 'Event Date & Time',
            type: 'datetime',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'string',
            description: 'E.g. Church Auditorium, Online, Zoom link, etc.',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'excerpt',
            title: 'Excerpt',
            type: 'text',
            rows: 3,
            description: 'Short summary for event cards or previews.',
        }),
        defineField({
            name: 'coverImage',
            title: 'Cover Image',
            type: 'image',
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'content',
            title: 'Event Details',
            type: 'blockContent',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'cta',
            title: 'Call to Action',
            type: 'object',
            fields: [
                defineField({
                    name: 'label',
                    title: 'Button Label',
                    type: 'string',
                }),
                defineField({
                    name: 'url',
                    title: 'Link URL',
                    type: 'url',
                }),
            ],
            options: { collapsible: true, collapsed: true },
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'reference',
            to: [{ type: 'eventCategory' }],
            description: 'Optional event category (e.g., Conference, Youth, Prayer Meeting)',
        }),
        defineField({
            name: 'relatedEvents',
            title: 'Related Events',
            type: 'array',
            of: [{ type: 'reference', to: [{ type: 'event' }] }],
            description: 'Select related or similar events to display in the details page.',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'location',
            media: 'coverImage',
        },
        prepare({ title, subtitle, media }) {
            return {
                title,
                subtitle: subtitle ? `📍 ${subtitle}` : 'No location set',
                media,
            }
        },
    },
})

// *[_type == "event" && date > now()] | order(date asc) // Upcoming
// *[_type == "event" && date <= now()] | order(date desc) // Past
