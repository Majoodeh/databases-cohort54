import dotenv from 'dotenv';
dotenv.config();
import { MongoClient } from 'mongodb';
const URI = process.env.URI;

async function transferMoney(fromAccount, toAccount, amount, remark) {
  if (
    typeof fromAccount !== 'number' ||
    typeof toAccount !== 'number' ||
    typeof amount !== 'number'
  ) {
    throw new Error('Invalid input types');
  }
  const client = new MongoClient(URI);

  try {
    await client.connect();
  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}
