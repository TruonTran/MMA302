export const validateTask = (title, description, dueDate) => {
    if (!title || !description || !dueDate) {
        return 'Title, description, and due date are required';
    }
    return null;
};