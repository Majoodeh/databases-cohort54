function getPopulation(Country, name, code, cb) {
  // assuming that connection to the database is established and stored as conn
  conn.query(
    `SELECT Population FROM ${Country} WHERE Name = '${name}' and code = '${code}'`,
    function (err, result) {
      if (err) cb(err);
      if (result.length == 0) cb(new Error('Not found'));
      cb(null, result[0].name);
    }
  );
}

//1.Give an example of a value that can be passed as name and code that would take advantage of SQL-injection and ( fetch all the records in the database)

//!  name = "name" OR  1=1;
//! code = "code" Or 1=1;

//2. Rewrite the function so that it is no longer vulnerable to SQL injection
function getPopulation(Country, name, code, cb) {
  // assuming that connection to the database is established and stored as conn

  const parameters = [name, code];

  conn.query(
    `SELECT Population FROM ${Country} WHERE Name = ? and code = ?`,
    parameters,
    function (err, result) {
      if (err) cb(err);
      if (result.length == 0) cb(new Error('Not found'));
      cb(null, result[0].name);
    }
  );
}
