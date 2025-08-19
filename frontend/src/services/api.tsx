import axios from 'axios';

interface Todo {
    id?: number;
    content: string;
    is_completed: boolean;
    created_at?: string;
    updated_at?: string;
}

// GET requests - URL parameters
export const getTodos = async () => {
    const response = await axios.get(`http://localhost:8000/todos`);
    return response.data;
};

export const getTodo = async (id: number) => {
    const response = await axios.get(`http://localhost:8000/todos/${id}`);
    return response.data;
};

export const createTodo = async (content: string) => {
    const response = await axios.post(`http://localhost:8000/todos`, { content });
    return response.data;
};

export const updateCompletion = async (id: number) => {
    const response = await axios.patch(`http://localhost:8000/todos/${id}`);
    return response.data;
};

export const updateContent = async (id: number, content: string) => {
    const response = await axios.patch(`http://localhost:8000/todos/${id}/content`, { content });
    return response.data;
}; 
export const deleteTodo = async (id: number) => {
    const response = await axios.delete(`http://localhost:8000/todos/${id}`);
    return response.data;
};
