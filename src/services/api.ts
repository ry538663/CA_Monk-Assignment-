import axios from 'axios';

const API_URL = 'http://localhost:3001/blogs';

export interface Blog {
    id: string;
    title: string;
    category: string[];
    description: string;
    date: string;
    coverImage: string;
    content: string;
}

export type NewBlog = Omit<Blog, 'id'>;

export const fetchBlogs = async (): Promise<Blog[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const fetchBlogById = async (id: string): Promise<Blog> => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

export const createBlog = async (blog: NewBlog): Promise<Blog> => {
    const response = await axios.post(API_URL, blog);
    return response.data;
};
