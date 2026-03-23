
import * as Yup from 'yup';

export const NoteSchema = Yup.object().shape({
    title: Yup.string()
        .trim()
        .min(1, 'Title must be at least 1 character')
        .max(100, 'Title cannot exceed 100 characters')
        .required('Title is required'),
    content: Yup.string()
        .trim()
        .min(1, 'Content must be at least 1 character')
        .max(5000, 'Content cannot exceed 5000 characters')
        .required('Content is required'),
}); 