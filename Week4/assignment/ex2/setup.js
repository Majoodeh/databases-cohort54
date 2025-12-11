import dotenv from 'dotenv';
dotenv.config();
import { MongoClient } from 'mongodb';
const URI = process.env.URI;

async function main() {
  const client = new MongoClient(URI);
  try {
    await client.connect();
    await client.db('HYF_Assignment').collection('bank_accounts').drop();
    await addData(client);
  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}
main();

export async function addData(client) {
  await client
    .db('HYF_Assignment')
    .collection('bank_accounts')
    .insertMany([
      //  do that :Just like last last week we want an account document to have an account_number and balance field. Then it should have another field called account_changes that is an array that contains the fields: change_number, amount, changed_date, remark.

      {
        account_number: 4568131,
        balance: 1500, // Added a balance since it was missing
        account_changes: [
          {
            change_number: 1,
            amount: 1500,
            changed_date: new Date('2025-11-20T08:00:00Z'),
            remark: 'Initial Deposit',
          },
        ],
      },
      {
        account_number: 4598623,
        balance: 7500,
        account_changes: [
          {
            change_number: 1,
            amount: 8000,
            changed_date: new Date('2025-11-22T10:30:00Z'),
            remark: 'Initial Deposit',
          },
          {
            change_number: 2,
            amount: -500,
            changed_date: new Date('2025-11-25T14:45:00Z'),
            remark: 'ATM Withdrawal',
          },
        ],
      },
    ]);

  console.log('Data added successfully');
}

export { main };
