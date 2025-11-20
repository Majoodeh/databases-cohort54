import dotenv from 'dotenv';
import { Client } from 'pg';
import pg from 'pg';
dotenv.config();

const password = String(process.env.databasePassword);

const config = {
  user: 'hyfuser',
  host: 'localhost',
  database: 'world',
  password: password,
  port: 5433,
};

async function worldDatabase() {
  const client = new pg.Client(config);
  // function to execute query
  async function executeQuery(client, query) {
    const result = await client.query(query);
    console.log(result.rows);
    return result.rows;
  }

  try {
    await client.connect();
    console.log('Connected to {WORLD} database.');

    //1.What are the names of countries with population greater than 8 million?
    const queryPopulation = `SELECT Name FROM country WHERE Population > 8000000 ;`;
    await executeQuery(client, queryPopulation);

    // 2.What are the names of countries that have "land" in their names?
    const queryLand = `SELECT Name FROM country WHERE Name LIKE '%land%';`;
    await executeQuery(client, queryLand);

    //3. What are the names of the cities with population in between 500,000 and 1 million?
    const queryCityPopulation = ` SELECT Name, Population FROM city WHERE Population BETWEEN 500000 AND 1000000;`;
    await executeQuery(client, queryCityPopulation);

    //4. What's the name of all the countries on the continent 'Europe'?
    const queryEurope = `SELECT Name FROM country WHERE Continent = 'Europe';`;
    await executeQuery(client, queryEurope);

    //5. List all the countries in the descending order of their surface area.
    const querySurfaceArea = `SELECT Name, SurfaceArea From country ORDER BY SurfaceArea DESC;`;
    await executeQuery(client, querySurfaceArea);

    //6. What are the names of all the cities in the Netherlands?
    const queryNetherlands = ` SELECT Name FROM city WHERE CountryCode = 'NLD';`;
    await executeQuery(client, queryNetherlands);

    //7. What is the total population of the Rotterdam ?
    const queryRotterdam = ` SELECT Population FROM city WHERE Name = 'Rotterdam';`;
    await executeQuery(client, queryRotterdam);

    //8. What's the top 10 countries by Surface Area?
    const query10SurfaceArea = `SELECT Name, SurfaceArea FROM country ORDER BY SurfaceArea DESC LIMIT 10;`;
    await executeQuery(client, query10SurfaceArea);

    //9. What's the top 10 most populated cities?
    const query10PopulatedCities = `SELECT Name, Population FROM city ORDER BY Population DESC LIMIT 10;`;
    await executeQuery(client, query10PopulatedCities);

    //10. What is the population of the world?
    const queryWorldPopulation = ` SELECT SUM(Population ) AS WorldPopulation FROM country;`;
    await executeQuery(client, queryWorldPopulation);
  } catch (error) {
    console.error('Connection error', error.message);
  }
}

worldDatabase();
