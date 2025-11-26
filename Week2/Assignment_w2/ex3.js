import { authorsTable, updateAuthorTable } from './ex1.js';
import {
  researchPapers,
  authorsPapers,
  insertIntoAuthors,
  insertINtoResearchPapers,
  insertIntoAuthorsPapers,
} from './ex2.js';

// Write a query that prints names of all authors and their corresponding mentors.
const authorsMentorsQuery = ` SELECT 
  a.Author AS Author, M.Author AS mentor
  FROM Author AS A LEFT JOIN Author AS  M ON A.mentor = M.author_id;`;

authorsMentorsQuery;

// Write a query that prints all columns of authors and their published paper_title
//  If there is an author without any research_Papers, print the information of that author too.

const authorsPapersQuery = ` SELECT A.*, RP.paper_title
FROM Author AS A LEFT JOIN research_Papers AS RP ON A.author_id = RP.paper_id
LEFT JOIN research_Papers AS RP ON A.author_id = RP.paper_id;`;

authorsPapersQuery;

export { authorsMentorsQuery, authorsPapersQuery };
