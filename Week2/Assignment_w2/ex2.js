import { authorsTable, updateAuthorTable } from './ex1.js';

const researchPapers = ` CREATE TABLE research_Papers(
paper_id INT PRIMARY KEY,
paper_title VARCHAR(50) NOT NULL,
conference VARCHAR(50),
publish_date DATE,

) `;

researchPapers;

const authorsPapers = ` CREATE TABLE authors_papers(
author_id INT NOT NULL,
paper_id INT NOT NULL,
PRIMARY KEY (author_id, paper_id),
FOREIGN KEY (author_id) REFERENCES authorsTable(author_id),
FOREIGN KEY (paper_id) REFERENCES research_Papers(paper_id)`;

authorsPapers;

//15 authors data insert

const insertIntoAuthors = `INSERT INTO authorsTable(author_id, author_name, university, date_of_birth, h_index, gender, mentor) VALUES
(1, 'Alice Smith', 'University A', '1980-05-15', 25, 'Female',1),
(2, 'Bob Johnson', 'University B', '1975-09-23', 30, 'Male', 2),
(3, 'Carol Williams', 'University C', '1988-12-02', 15, 'Female',5),
(4, 'David Brown', 'University D', '1990-07-19', 20, 'Male',9),
(5, 'Eva Davis', 'University E', '1982-11-30', 28, 'Female',3),
(5, 'Eva Davis', 'University E', '1982-11-30', 28, 'Female',9);
(6, 'Frank Miller', 'University F', '1978-03-14', 22, 'Male',4),
(7, 'Grace Wilson', 'University G', '1985-08-25', 18, 'Female',7),
(8, 'Henry Moore', 'University H', '1992-01-10', 12, 'Male',8),
(9, 'Ivy Taylor', 'University I', '1983-04-05', 27, 'Female',9),
(10, 'Jack Anderson', 'University J', '1979-10-17', 35, 'Male',10),
(11, 'Kathy Thomas', 'University K', '1987-06-22', 16, 'Female',11),
(12, 'Larry Jackson', 'University L', '1991-02-28', 14, 'Male',3),
(13, 'Mona White', 'University M', '1984-09-09', 24, 'Female',2),
(14, 'Nate Harris', 'University N', '1976-12-15', 29, 'Male',5),
(15, 'Olivia Martin', 'University O', '1989-03-03', 19, 'Female',1);`;

const insertINtoResearchPapers = `INSERT INTO researchPapers(paper_id,paper_title,conference,publish_date) VALUES
(100, 'Advances in AI', 'AI Conference 2020', '2020-06-15'),
(200, 'Quantum Computing Basics', 'Quantum Tech 2019', '2019-11-20'),
(300, 'Blockchain Innovations', 'Blockchain Summit 2021', '2021-03-10'),
(400, 'Cybersecurity Trends', 'CyberSec Expo 2018', '2018-09-05'),
(500, 'Data Science Applications', 'DataCon 2020', '2020-12-01'),
(600, 'Machine Learning Techniques', 'ML Symposium 2019', '2019-05-22'),
(700, 'Cloud Computing Advances', 'CloudConf 2021', '2021-07-30'),
(800, 'IoT Developments', 'IoT World 2018', '2018-04-18'),
(900, 'AR/VR Technologies', 'TechVision 2020', '2020-10-12'),
(1000, '5G Network Evolution', 'NetTech 2019', '2019-08-27'),
(1100, 'Big Data Analytics', 'Data Summit 2021', '2021-02-14'),
(1200, 'Edge Computing', 'EdgeCon 2018', '2018-11-03'),
(1300, 'DevOps Best Practices', 'DevOps Days 2020', '2020-05-19'),
(1400, 'Software Engineering Trends', 'SoftEng Conf 2019', '2019-03-29'),
(1500, 'Digital Transformation', 'DigiTrans 2021', '2021-09-07'),
(1600, 'AI in Healthcare', 'HealthTech 2020', '2020-01-23'),
(1700, 'Robotics Innovations', 'RoboCon 2019', '2019-12-11'),
(1800, 'Sustainable Tech', 'GreenTech 2021', '2021-06-16'),
(1900, 'Virtual Collaboration Tools', 'CollabConf 2018', '2018-02-08'),
(2000, 'Autonomous Vehicles', 'AutoTech 2020', '2020-08-29'),
(2100, 'Natural Language Processing', 'NLP Summit 2019', '2019-04-14'),
(2200, 'Quantum Cryptography', 'QuantumSec 2021', '2021-10-21'),
(2300, 'Wearable Technologies', 'WearTech 2018', '2018-07-13'),
(2400, 'Smart Cities', 'UrbanTech 2020', '2020-11-05'),
(2500, 'Digital Twins', 'DT Conference 2019', '2019-09-30'),
(2600, 'AI Ethics', 'Ethics in Tech 2021', '2021-01-18'),
(2700, '5G and IoT Integration', 'NetIoT 2020', '2020-03-27'),
(2800, 'Cloud Security', 'CloudSec 2019', '2019-06-09'),
(2900, 'Data Privacy', 'PrivacyCon 2021', '2021-08-15'),
(3000, 'Future of Work', 'WorkTech 2018', '2018-10-22');`;

const insertIntoAuthorsPapers = `INSERT INTO authors_papers(author_id,paper_id) VALUES
(1, 100),
(2, 200),
(3, 300),
(4, 400),
(5, 500),
(6, 600),
(7, 700),
(8, 800),
(9, 900),
(10, 1000),
(11, 1100),
(12, 1200),
(13, 1300),
(14, 1400),
(15, 1500),
(1, 1600),
(2, 1700),
(3, 1800),
(4, 1900),
(5, 2000),
(6, 2100),
(7, 2200),`;

export {
  researchPapers,
  authorsPapers,
  insertIntoAuthors,
  insertINtoResearchPapers,
  insertIntoAuthorsPapers,
};
