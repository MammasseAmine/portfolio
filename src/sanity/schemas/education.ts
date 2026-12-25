import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'education',
    title: 'Academic Journey Entry',
    type: 'document',
    orderings: [
        {
            title: 'Timeline order',
            name: 'timelineOrder',
            by: [{ field: 'sortOrder', direction: 'asc' }],
        },
    ],
    preview: {
        select: {
            title: 'degree',
            subtitle: 'institution',
            description: 'period',
        },
    },
    fields: [
        defineField({
            name: 'degree',
            title: 'Degree or Qualification',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'institution',
            title: 'Institution',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'period',
            title: 'Period',
            type: 'string',
            description: 'For example: 2023 - Present',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 3,
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'tags',
            title: 'Topics',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' },
        }),
        defineField({
            name: 'sortOrder',
            title: 'Timeline order',
            type: 'number',
            description: 'Use 1 for the newest entry, then 2, 3, and so on.',
            validation: (Rule) => Rule.required().integer().min(1),
        }),
    ],
})
