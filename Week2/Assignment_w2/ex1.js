const authorsTable = `CREATE TABLE author (
author_id INT PRIMARY KEY,
author_name VARCHAR(50) NOT NULL,
university VARCHAR(50),
date_of_birth DATE,
h_index INT,
gender VARCHAR(10));`;

authorsTable;

const updateAuthorTable = ` ALTER TABLE author(
ADD CONSTRAINT mentor INT,
FOREIGN KEY (mentor) REFERENCES author(author_id));`;

updateAuthorTable;

export { authorsTable, updateAuthorTable };
