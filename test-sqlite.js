const sqlite3 = require('./lib/sqlite3');

// Create a new database in memory
const db = new sqlite3.Database(':memory:');

// Create a table
db.serialize(() => {
  db.run('CREATE TABLE test (id INTEGER PRIMARY KEY, name TEXT)');
  
  // Insert data
  const stmt = db.prepare('INSERT INTO test VALUES (?, ?)');
  for (let i = 0; i < 10; i++) {
    stmt.run(i, `Person ${i}`);
  }
  stmt.finalize();
  
  // Query data
  console.log('Querying data from the database:');
  db.each('SELECT id, name FROM test', (err, row) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log(`${row.id}: ${row.name}`);
  });
});

// Close the database when done
db.close((err) => {
  if (err) {
    console.error('Error closing database:', err);
    return;
  }
  console.log('Database closed successfully');
});
