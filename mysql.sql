
create table student(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR (200),
    email VARCHAR (200) UNIQUE,
    age INT (20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);