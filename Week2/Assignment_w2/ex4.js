import { authorTable } from './ex1.js';
import {
  researchPapers,
  authorsPapers,
  insertIntoAuthors,
  insertINtoResearchPapers,
  insertIntoAuthorsPapers,
} from './ex2.js';

// All research papers and the number of authors that wrote that paper.
const researchPapersAuthorsCountQuery = ` SELECT RP.paper_title, COUNT(AP.author_id) AS author_count
FROM research_Papers AS RP
LEFT JOIN authors_papers AS AP ON RP.paper_id = AP.paper_id
GROUP BY RP.paper_id, RP.paper_title;`;
researchPapersAuthorsCountQuery;

// Sum of the research papers published by all female authors.
const researchPapersByFemaleQuery = ` SELECT COUNT(AP.paper_id) AS female_papers_count
FROM authors AS A 
JOIN authors_papers AS AP ON A.author_id = AP.author_id
WHERE A.gender = 'Female';`;
researchPapersByFemaleQuery;

// Average of the h-index of all authors per university.
const averageHIndexPerUniversityQuery = ` SELECT A.university, AVG(A.h_index) AS average_h_index
FROM authors AS A
GROUP BY A.university;`;
averageHIndexPerUniversityQuery;

// Sum of the research papers of the authors per university.
const sumResearchPapersPerUniversityQuery = ` SELECT A.university, COUNT(AP.paper_id) AS total_papers
FROM authors AS A
LEFT JOIN authors_papers AS AP ON A.author_id = AP.author_id
GROUP BY A.university;`;

sumResearchPapersPerUniversityQuery;

// Minimum and maximum of the h-index of all authors per university.
const minMaxHIndexPerUniversityQuery = ` SELECT A.university, MIN(A.h_index) AS min_index, MAX(A.h_index) AS max_index
FROM authors AS A GROUP BY A.university;`;

minMaxHIndexPerUniversityQuery;
