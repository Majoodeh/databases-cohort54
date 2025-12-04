import { MongoClient, ServerApiVersion } from 'mongodb';

import { seedDatabase } from './seedDatabase.js';

import dotenv from 'dotenv';
dotenv.config({ path: 'assignment/.env' });
// dotenv.config('assignment/.env');

async function createEpisodeExercise(client) {
  /**
   * We forgot to add the last episode of season 9. It has this information:
   *
   * episode: S09E13
   * title: MOUNTAIN HIDE-AWAY
   * elements: ["CIRRUS", "CLOUDS", "CONIFER", "DECIDIOUS", "GRASS", "MOUNTAIN", "MOUNTAINS", "RIVER", "SNOWY_MOUNTAIN", "TREE", "TREES"]
   */

  // Write code that will add this to the collection!

  const episodeInformation = {
    episode: 'S09E13',
    title: 'MOUNTAIN HIDE-AWAY',
    elements: [
      'CIRRUS',
      'CLOUDS',
      'CONIFER',
      'DECIDIOUS',
      'GRASS',
      'MOUNTAIN',
      'MOUNTAINS',
      'RIVER',
      'SNOWY_MOUNTAIN',
      'TREE',
      'TREES',
    ],
  };

  const result = await client
    .db('databaseWeek3')
    .collection('bob_ross_episodes')
    .insertOne(episodeInformation);

  console.log(
    `Created season 9 episode 13 and the document got the id \x1b[33m${result.insertedId}\x1b[0m`
  );
}

async function findEpisodesExercises(client) {
  /**
   * Complete the following exercises.
   * The comments indicate what to do and what the result should be!
   */

  // Find the title of episode 2 in season 2 [Should be: WINTER SUN]
  const resultTitle = await client
    .db('databaseWeek3')
    .collection('bob_ross_episodes')
    .findOne({ episode: 'S02E02' });

  console.log(
    `The title of episode 2 in season 2 is \x1b[36m${resultTitle.title}\x1b[0m`
  );

  // Find the season and episode number of the episode called "BLACK RIVER" [Should be: S02E06]

  const resultSeason = await client
    .db('databaseWeek3')
    .collection('bob_ross_episodes')
    .findOne({ title: 'BLACK RIVER' });

  console.log(
    `The season and episode number of the "BLACK RIVER" episode is \x1b[35m${resultSeason.episode}\x1b[0m`
  );

  // Find all of the episode titles where Bob Ross painted a CLIFF [Should be: NIGHT LIGHT, EVENING SEASCAPE, SURF'S UP, CLIFFSIDE, BY THE SEA, DEEP WILDERNESS HOME, CRIMSON TIDE, GRACEFUL WATERFALL]

  const cursor = client
    .db('databaseWeek3')
    .collection('bob_ross_episodes')
    .find({ elements: { $in: ['CLIFF'] } });

  const resultEpisodesTitles = await cursor.toArray();

  let titlesArr = [];

  resultEpisodesTitles.forEach((result) => {
    titlesArr.push(result.title);
  });

  console.log(
    `The episodes that Bob Ross painted a CLIFF are \x1b[32m${titlesArr}\x1b[0m`
  );

  // Find all of the episode titles where Bob Ross painted a CLIFF and a LIGHTHOUSE [Should be: NIGHT LIGHT]

  const cursor2 = client
    .db('databaseWeek3')
    .collection('bob_ross_episodes')
    .find({ elements: { $all: ['CLIFF', 'LIGHTHOUSE'] } });

  const resultCliffAndLighthouse = await cursor2.toArray();

  let episodeArray = [];

  resultCliffAndLighthouse.forEach((result) => {
    episodeArray.push(result.title);
  });

  console.log(
    `The episodes that Bob Ross painted a CLIFF and a LIGHTHOUSE are \x1b[31m${episodeArray}\x1b[0m`
  );
}

async function updateEpisodeExercises(client) {
  /**
   * There are some problems in the initial data that was filled in.
   * Let's use update functions to update this information.
   *
   * Note: do NOT change the data.json file
   */

  // Episode 13 in season 30 should be called BLUE RIDGE FALLS, yet it is called BLUE RIDGE FALLERS now. Fix that

  const results = await client
    .db('databaseWeek3')
    .collection('bob_ross_episodes')
    .updateOne(
      {
        name: 'BLUE RIDGE FALLERS',
      },
      { $set: { name: 'BLUE RIDGE FALLS' } }
    );

  console.log(
    `Ran a command to update episode 13 in season 30 and it updated \x1b[35m${results.matchedCount}\x1b[0m episodes`
  );

  // Unfortunately we made a mistake in the arrays and the element type called 'BUSHES' should actually be 'BUSH' as sometimes only one bush was painted.
  // Update all of the documents in the collection that have `BUSHES` in the elements array to now have `BUSH`
  // It should update 120 episodes!

  const updateManyDocuments = await client
    .db('databaseWeek3')
    .collection('bob_ross_episodes')
    .updateMany(
      { elements: { $in: ['BUSHES'] } },
      { $set: { elements: 'BUSH' } }
    );

  console.log(
    `Ran a command to update all the BUSHES to BUSH and it updated \x1b[36m${updateManyDocuments.modifiedCount}\x1b[0m episodes`
  );
}

async function deleteEpisodeExercise(client) {
  /**
   * It seems an errand episode has gotten into our data.
   * This is episode 14 in season 31. Please remove it and verify that it has been removed!
   */

  const deleteEpisode = await client
    .db('databaseWeek3')
    .collection('bob_ross_episodes')
    .deleteOne({ episode: 'S31E14' });

  console.log(
    `Ran a command to delete episode and it deleted \x1b[32m${deleteEpisode.deletedCount}\x1b[0m episodes`
  );
}

async function main() {
  if (process.env.MONGODB_URL == null) {
    throw Error(
      `You did not set up the environment variables correctly. Did you create a '.env' file and add a package to create it?`
    );
  }
  const client = new MongoClient(process.env.MONGODB_URL, {
    serverApi: ServerApiVersion.v1,
  });

  try {
    await client.connect();

    // Seed our database
    await seedDatabase(client);

    // CREATE
    await createEpisodeExercise(client);

    // READ
    await findEpisodesExercises(client);

    // UPDATE
    await updateEpisodeExercises(client);

    // DELETE
    await deleteEpisodeExercise(client);
  } catch (err) {
    console.error(err);
  } finally {
    // Always close the connection at the end
    client.close();
  }
}

main();

/**
 * In the end the console should read something like this: 

Created season 9 episode 13 and the document got the id 625e9addd11e82a59aa9ff93
The title of episode 2 in season 2 is WINTER SUN
The season and episode number of the "BLACK RIVER" episode is S02E06
The episodes that Bob Ross painted a CLIFF are NIGHT LIGHT, EVENING SEASCAPE, SURF'S UP, CLIFFSIDE, BY THE SEA, DEEP WILDERNESS HOME, CRIMSON TIDE, GRACEFUL WATERFALL
The episodes that Bob Ross painted a CLIFF and a LIGHTHOUSE are NIGHT LIGHT
Ran a command to update episode 13 in season 30 and it updated 1 episodes
Ran a command to update all the BUSHES to BUSH and it updated 120 episodes
Ran a command to delete episode and it deleted 1 episodes
 
*/
