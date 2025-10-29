export default {
    name: 'inviteSomeonePage',
    title: 'Invite Someone Page',
    type: 'document',
    fields: [
        {
            name: 'heroImage',
            title: 'Hero Image',
            type: 'image',
            options: { hotspot: true },
        },
        {
            name: 'welcomeText',
            title: 'Welcome Text',
            type: 'string',
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
        },
        {
            name: 'testimonial',
            title: 'Testimonial',
            type: 'blockContent',
        },
        {
            name: 'tips',
            title: 'Tips',
            type: 'array',
            of: [{ type: 'string' }],
        },
    ],
}
