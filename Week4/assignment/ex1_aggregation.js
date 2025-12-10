import dotenv from 'dotenv';
dotenv.config();
import { MongoClient } from 'mongodb';
const URI = process.env.URI;

async function main() {
  const client = new MongoClient(URI);

  try {
    await client.connect();
    // 1st function call

    // await populationForCountryAndYear(client, 2020);

    await infoForYearAndAge(client, 2000, 25);
  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}

async function populationForCountryAndYear(client, year) {
  if (typeof year !== 'number') {
    throw new error('Year must be a number');
    return;
  }

  const pipeline = [
    {
      $group: {
        _id: {
          year: `$${year}`,
          country: '$Country',
        },
        totalPolpulation: {
          $sum: { $add: ['$F', '$M'] },
        },
      },
    },
    { $limit: 5 },
  ];
  const aggCrusor = client
    .db('HYF_Assignment')
    .collection('population_pyramid_1950-2022')
    .aggregate(pipeline);

  await aggCrusor.forEach((result) => {
    console.log(result);
  });
}

async function infoForYearAndAge(client, year, age) {
  if (typeof year !== 'number' || typeof age !== 'number') {
    throw new error('Year and Age must be numbers');
    return;
  }

  const pipeline = [
    {
      $group: {
        _id: {
          year: `$${year}`,
          Age: `$${age}`,
        },
        totalPolpulation: {
          $sum: {
            $add: ['$F', '$M'],
          },
        },
      },
    },
  ];

  const aggCrusor = client
    .db('HYF_Assignment')
    .collection('population_pyramid_1950-2022')
    .aggregate(pipeline);

  await aggCrusor.forEach((result) => {
    console.log(result);
  });
}

main();
