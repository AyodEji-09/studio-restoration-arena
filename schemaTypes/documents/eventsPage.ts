import { defineType, defineField } from 'sanity'

export const eventsPage = defineType({
    name: 'eventsPage',
    title: 'Events Page',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Page Title',
            type: 'string',
            initialValue: 'Events',
        }),
        defineField({
            name: 'hero',
            title: 'Hero Section',
            type: 'heroSection',
        }),
        defineField({
            name: 'introText',
            title: 'Intro Text',
            type: 'text',
            rows: 3,
            description: 'Short introduction to display above the events list.',
        }),
        defineField({
            name: 'featuredEvent',
            title: 'Featured Event',
            type: 'reference',
            to: [{ type: 'event' }],
            description: 'Optional highlighted event to show at the top of the page.',
        }),
        defineField({
            name: 'tabConfig',
            title: 'Tab Configuration',
            type: 'object',
            fields: [
                defineField({
                    name: 'upcomingLabel',
                    title: 'Upcoming Events Label',
                    type: 'string',
                    initialValue: 'Upcoming Events',
                }),
                defineField({
                    name: 'pastLabel',
                    title: 'Past Events Label',
                    type: 'string',
                    initialValue: 'Past Events',
                }),
            ],
            options: { collapsible: true, collapsed: true },
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'featuredEvent.title',
        },
        prepare({ title, subtitle }) {
            return {
                title: title || 'Events Page',
                subtitle: subtitle ? `Featured: ${subtitle}` : 'No featured event set',
            }
        },
    },
})
