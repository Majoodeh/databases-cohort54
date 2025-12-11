import { main } from './setup.js';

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

  const session = client.startSession();

  try {
    const transctionResults = await session.withTransaction(async () => {
      const fromAccountWithdraw = await client
        .db('HYF_Assignment')
        .collection('bank_accounts')
        .findOne({ account_number: fromAccount }, { session });

      console.log(fromAccountWithdraw);

      // checks for fromAccount

      // check existence
      if (!fromAccountWithdraw) {
        await session.abortTransaction();
        throw new Error(
          `The account with number ${fromAccount} does not exist`
        );
      }

      // check for the balance
      if (fromAccountWithdraw.balance < amount) {
        await session.abortTransaction();
        throw new Error(
          `The account with number ${fromAccount} has ${fromAccountWithdraw.balance} wich is less than ${amount}`
        );
      }

      // withdraw  info
      const newAmountFrom = fromAccountWithdraw.balance - amount;
      const accountChangeFrom = {
        change_number: fromAccountWithdraw.account_changes.length + 1,
        amount: newAmountFrom,
        changed_date: new Date(),
        remark: remark,
      };

      // withdraw >> fromAccount
      await client
        .db('HYF_Assignment')
        .collection('bank_accounts')
        .updateOne(
          { account_number: fromAccount },
          {
            $set: { balance: newAmountFrom },
            $push: { account_changes: accountChangeFrom },
          },
          { session }
        );

      console.log(
        `Withdrawn ${amount} from account ${fromAccount} successfully`
      );

      // deposit info
      const newAmountTo = amount + fromAccountWithdraw.balance;
      const accountChangeTo = {
        change_number: fromAccountWithdraw.account_changes.length + 1,
        amount: newAmountTo,
        changed_date: new Date(),
        remark: remark,
      };

      // deposit >> toAccount
      await client
        .db('HYF_Assignment')
        .collection('bank_accounts')
        .updateOne(
          { account_number: toAccount },
          {
            $set: { balance: newAmountTo },
            $push: { account_changes: accountChangeTo },
          },
          { session }
        );
      console.log(`Deposited ${amount} to account ${toAccount} successfully`);
    });
  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}

/**
 * @param {number} fromAccount
 * @param {number} toAccount
 * @param {number} amount
 * @param {string} remark
 */

export { transferMoney };
