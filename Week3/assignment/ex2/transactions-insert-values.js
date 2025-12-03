import {
  createAccountsTable,
  createAccountChangesTable,
} from './ex2/transactions-create-tables.js';

export const insertIntoAccountTable = `
insert into accounts (account_number, balance)
 values
    (101, 1000.00),
    (102, 2500.00),
    (103, 3000.00),
    (104, 1500.00),
    (105, 5000.00),
    (106, 750.00),
    (107, 1200.00),
    (108, 900.00),
    (109, 4000.00),
    (110, 600.00) 
`;

export const insertIntoAccountChangesTable = `
insert into account_changes (change_number, account_number, amount, change_date, remark)
values
    (1, 101, -100.00, '2024-01-10 10:00:00', 'ATM Withdrawal'),
    (2, 102, 500.00, '2024-01-11 12:30:00', 'Salary Deposit'),
    (3, 103, -50.00, '2024-01-12 14:15:00', 'Grocery Shopping'),
    (4, 104, -200.00, '2024-01-13 16:45:00', 'Utility Bill Payment'),
    (5, 105, 1000.00, '2024-01-14 09:20:00', 'Freelance Payment'),
    (6, 106, -75.00, '2024-01-15 11:10:00', 'Dining Out'),
    (7, 107, -150.00, '2024-01-16 13:50:00', 'Online Shopping'),
    (8, 108, 300.00, '2024-01-17 15:30:00', 'Gift Received'),
    (9, 109, -500.00, '2024-01-18 17:25:00', 'Car Repair'),
    (10, 110, -60.00, '2024-01-19 19:00:00', 'Fuel Purchase')
`;
