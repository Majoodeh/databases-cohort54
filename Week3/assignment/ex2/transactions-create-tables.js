export const createAccountsTable = `
create table if not exists accounts (
account_number INT PRIMARY KEY,
balance Decimal(10,2)  )` ;

export const createAccountChangesTable = `
create table if not exists account_changes (
change_number INT Primary Key,
account_number INT,
amount Decimal(10,2),
change_date time,
remark VARCHAR(255),
FOREIGN KEY (account_number) REFERENCES accounts(account_number) )`;

