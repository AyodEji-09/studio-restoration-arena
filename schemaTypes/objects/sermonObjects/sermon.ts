// /schemas/documents/sermon.ts
import { defineType, defineField } from 'sanity'

export const sermon = defineType({
    name: 'sermon',
    title: 'Sermon',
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
            name: "thumbnail",
            title: "Thumbnail Image",
            type: "image",
            options: { hotspot: true },
          }),
        defineField({
            name: 'date',
            title: 'Date',
            type: 'datetime',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'preacher',
            title: 'Preacher',
            type: 'reference',
            to: [{ type: 'preacher' }],
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'reference',
            to: [{ type: 'sermonCategory' }],
        }),
        defineField({
            name: 'excerpt',
            title: 'Excerpt',
            type: 'text',
            rows: 3,
            description: 'Short summary for cards or previews.',
        }),
        defineField({
            name: 'coverImage',
            title: 'Cover Image',
            type: 'image',
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'media',
            title: 'Media',
            type: 'object',
            fields: [
                defineField({
                    name: 'videoUrl',
                    title: 'Video URL (YouTube, Vimeo, etc.)',
                    type: 'url',
                }),
                defineField({
                    name: 'audioFile',
                    title: 'Audio File',
                    type: 'file',
                    options: { accept: 'audio/*' },
                }),
            ],
            options: { collapsible: true, collapsed: true },
        }),
        defineField({
            name: 'content',
            title: 'Content',
            type: 'blockContent',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'relatedSermons',
            title: 'Related Sermons',
            type: 'array',
            of: [{ type: 'reference', to: [{ type: 'sermon' }] }],
            description: 'Manually select sermons that are related or part of a series.',
            options: {
                layout: 'grid',
            },
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'preacher.name',
            media: 'coverImage',
        },
        prepare({ title, subtitle, media }) {
            return {
                title,
                subtitle: subtitle ? `By ${subtitle}` : 'No preacher assigned',
                media,
            }
        },
    },
})
