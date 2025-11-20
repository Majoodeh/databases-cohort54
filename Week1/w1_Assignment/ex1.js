import pg from 'pg';
import { Client } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const password = String(process.env.databasePassword);

// connection configuration
const config = {
  user: 'hyfuser',
  host: 'localhost',
  database: 'postgres',
  password: password,
  port: 5433,
};

async function runQueries() {
  // code will go here
  const client = new pg.Client(config);

  try {
    await client.connect();

    // create the database
    await client.query('CREATE DATABASE meetup;');
    console.log('Database " meetup " created.');
  } catch (error) {
    console.error('Error during database creation:', error.message);
  }
}

runQueries();

const meetupConfig = {
  user: 'hyfuser',
  host: 'localhost',
  database: 'meetup',
  password: password,
  port: 5433,
};

const meetupClient = new pg.Client(meetupConfig);

async function runMeetupQueries() {
  try {
    await meetupClient.connect();
    console.log('Connected to the " meetup " database.');

    // create tables

    // INVITEE TABLE
    //3.Create a table called Invitee with the following fields (invitee_no, invitee_name and invited_by)

    const createInviteeTable = `
    CREATE TABLE Invitee (
    invitee_no SERIAL PRIMARY KEY,
    invitee_name VARCHAR(100) NOT NULL,
    invited_by VARCHAR(100) NOT NULL
    );`;
    await meetupClient.query(createInviteeTable);
    console.log('Table Invitee created.');

    // ROOM TABLE
    //4.Create a table called Room with the following fields (room_no, room_name and floor_number)

    const createRoomTable = `
    CREATE TABLE room (
     room_no SERIAL PRIMARY KEY, 
    room_name VARCHAR(100) NOT NULL, 
    floor_number INTEGER    );`;
    await meetupClient.query(createRoomTable);
    console.log('Table room created.');

    // MEETING TABLE
    //5.Create a table called Meeting with the following fields (meeting_no, meeting_title, starting_time, ending_time ,room_no)

    const creatMeetingTable = `
    CREATE TABLE Meeting (
    meeting_no SERIAL PRIMARY KEY,
    meeting_title VARCHAR(100) NOT NULL,
    starting_time TIMESTAMP NOT NULL,
    ending_time TIMESTAMP NOT NULL,
    room_no INTEGER
  );`;
    await meetupClient.query(creatMeetingTable);
    console.log('Table Meeting created.');

    // Data Insertion
    // 6- Insert 5 rows into each table with relevant fields.
    // Room data:
    const insertRooms = [
      // [room_name , floor_number]
      ['Room A', 1],
      ['Room B', 2],
      ['Room C', 3],
      ['Room D', 4],
      ['Room E', 5],
    ];
    for (const [room_name, floor_number] of insertRooms) {
      await meetupClient.query(
        'INSERT INTO room (room_name, floor_number) VALUES ($1, $2);',
        [room_name, floor_number]
      );
    }
    console.log('Inserted 5 rows into Room table.');

    // Invitee data:
    const insertInvitees = [
      // [invitee_name , invited_by]
      ['Sanne', 'Jeroen'],
      ['Femke', 'Thijs'],
      ['Lotte', 'Daan'],
      ['Maud', 'Luuk'],
      ['Noa', 'Tijs'],
    ];
    for (const [invitee_name, invited_by] of insertInvitees) {
      await meetupClient.query(
        `INSERT INTO Invitee (invitee_name, invited_by) VALUES ($1, $2);`,
        [invitee_name, invited_by]
      );
    }
    console.log('Inserted 5 rows into Invitee table.');
    // Meeting data:
    const insertMeetings = [
      // [meeting_title, starting_time, ending_time, room_no]
      ['Procrastination Workshop', '2024-07-01 10:00', '2024-07-01 11:00', 1],
      ['Advanced Couch Sitting', '2024-07-02 14:00', '2024-07-02 15:30', 2],
      ['Nap Optimization Meeting', '2024-07-03 09:00', '2024-07-03 10:30', 3],
      ['Email Ignoring Strategies', '2024-07-04 16:00', '2024-07-04 17:00', 4],
      [
        'Motivation Recovery Session',
        '2024-07-05 11:00',
        '2024-07-05 12:00',
        5,
      ],
    ];
    for (const [
      meeting_title,
      starting_time,
      ending_time,
      room_no,
    ] of insertMeetings) {
      await meetupClient.query(
        `INSERT INTO Meeting(meeting_title, starting_time, ending_time, room_no) VALUES ($1, $2, $3, $4);`,
        [meeting_title, starting_time, ending_time, room_no]
      );
      console.log('Inserted 5 rows into Meeting table.');

      console.log('Tables creation and data insertion completed.');
    }
  } catch (error) {
    console.error(
      'Error connecting to the " meetup " database:',
      error.message
    );
  }
}

runMeetupQueries();
