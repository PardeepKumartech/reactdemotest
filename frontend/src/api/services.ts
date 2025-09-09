import { apiClient } from './client';

export interface Author {
  id: number;
  name: string;
  bio?: string;
  created_at: string;
  updated_at: string;
}

export interface Book {
  id: number;
  title: string;
  author_id: number;
  description?: string;
  published_year?: number;
  created_at: string;
  updated_at: string;
  author?: Author;
}

export interface CreateAuthorData {
  name: string;
  bio?: string;
}

export interface UpdateAuthorData {
  name?: string;
  bio?: string;
}

export interface CreateBookData {
  title: string;
  author_id: number;
  description?: string;
  published_year?: number;
}

export interface UpdateBookData {
  title?: string;
  author_id?: number;
  description?: string;
  published_year?: number;
}

// Author API calls
export const authorAPI = {
  getAll: (): Promise<Author[]> => 
    apiClient.get('/authors').then(response => response.data),
  
  getOne: (id: number): Promise<Author> => 
    apiClient.get(`/authors/${id}`).then(response => response.data),
  
  create: (data: CreateAuthorData): Promise<Author> => 
    apiClient.post('/authors', data).then(response => response.data),
  
  update: (id: number, data: UpdateAuthorData): Promise<Author> => 
    apiClient.put(`/authors/${id}`, data).then(response => response.data),
  
  delete: (id: number): Promise<void> => 
    apiClient.delete(`/authors/${id}`).then(response => response.data),
};

// Book API calls
export const bookAPI = {
  getAll: (): Promise<Book[]> => 
    apiClient.get('/books').then(response => response.data),
  
  getOne: (id: number): Promise<Book> => 
    apiClient.get(`/books/${id}`).then(response => response.data),
  
  create: (data: CreateBookData): Promise<Book> => 
    apiClient.post('/books', data).then(response => response.data),
  
  update: (id: number, data: UpdateBookData): Promise<Book> => 
    apiClient.put(`/books/${id}`, data).then(response => response.data),
  
  delete: (id: number): Promise<void> => 
    apiClient.delete(`/books/${id}`).then(response => response.data),
};
