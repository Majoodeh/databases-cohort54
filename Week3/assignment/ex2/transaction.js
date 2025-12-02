import {
  createAccountsTable,
  createAccountChangesTable,
} from './ex2/transactions-create-tables.js';

import {
  insertIntoAccountTable,
  insertIntoAccountChangesTable,
} from './ex2/transactions-insert-values.js';

export const transactionsTransfer = `
begin;
update accounts
set balance = balance - 1000.00
where account_number= 101;

update accounts
set balance = balance + 1000.00
where account_number = 102;

insert into account_changes ( change_number, account_number, amount, change_date, remark)
values
(11, 101, -1000.00, date , 'Transfer 1000 to 102'),
(12, 102, +1000.00, date, 'Received 1000 from account 101');

commit;

`;
