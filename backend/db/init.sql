-- Create tables if they don't exist
CREATE TABLE IF NOT EXISTS authors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    bio TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author_id INTEGER NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
    description TEXT,
    published_year INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO authors (name, bio) VALUES
('J.K. Rowling', 'British author best known for the Harry Potter series'),
('George R.R. Martin', 'American novelist and short story writer'),
('J.R.R. Tolkien', 'English writer, poet, philologist, and academic')
ON CONFLICT DO NOTHING;

INSERT INTO books (title, author_id, description, published_year) VALUES
('Harry Potter and the Philosopher''s Stone', 1, 'The first book in the Harry Potter series', 1997),
('A Game of Thrones', 2, 'The first book in A Song of Ice and Fire series', 1996),
('The Hobbit', 3, 'A fantasy novel about Bilbo Baggins', 1937)
ON CONFLICT DO NOTHING;