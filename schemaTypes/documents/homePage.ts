// /schemas/documents/homePage.js
import { defineType, defineField } from 'sanity'

export const homePage = defineType({
    name: 'homePage',
    title: 'Home Page',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Page Title',
            type: 'string',
        }),
        defineField({
            name: 'sections',
            title: 'Home Page Section',
            type: 'array',
            of: [
                { type: "heroSection" },
                { type: "welcomeSection" },
                { type: 'valueSection' },
                { type: 'whoWeAreSection' },
                { type: 'programsSection' },
                { type: 'contactSection' },
                // { type: "" },
            ],
            options: {
                sortable: true, // editors can reorder sections
            },
        }),
    ],
    preview: {
        select: {
            title: 'title',
        },
        prepare({ title }) {
            return {
                title: title || 'Home Page',
                subtitle: 'Page with modular sections',
            }
        },
    },
})

// example usage
// {page.sections.map((section) => {
//     switch (section._type) {
//       case 'heroSection':
//         return <Hero data={section} key={section._key} />
//       case 'welcomeSection':
//         return <Welcome data={section} key={section._key} />
//       default:
//         return null
//     }
//   })}
