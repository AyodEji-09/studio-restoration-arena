export default {
    name: 'joinFellowshipCenterPage',
    title: 'Join Fellowship Center Page',
    type: 'document',
    fields: [
        {
            name: 'heroImage',
            title: 'Hero Image',
            type: 'image',
            options: { hotspot: true },
        },
        {
            name: 'headline',
            title: 'Headline',
            type: 'string',
        },
        {
            name: 'subtext',
            title: 'Subtext',
            type: 'string',
        },
        {
            name: 'fellowshipCenters',
            title: 'Fellowship Centers',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'name', title: 'Name', type: 'string' },
                        { name: 'address', title: 'Address', type: 'string' },
                        { name: 'meetingTime', title: 'Meeting Time', type: 'string' },
                        {
                            name: 'contactName',
                            title: 'Coordinator Name',
                            type: 'string',
                        },
                        {
                            name: 'contactPhone',
                            title: 'Coordinator Phone',
                            type: 'string',
                        },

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
        {
            name: 'faqs',
            title: 'FAQs',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'question', title: 'Question', type: 'string' },
                        { name: 'answer', title: 'Answer', type: 'text' },
                    ],
                },
            ],
        },
    ],
}
