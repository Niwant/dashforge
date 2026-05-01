const { schemaStatements } = require("./schema.cjs");

function runMigrations(db) {
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  const migrate = db.transaction(() => {
    for (const statement of schemaStatements) {
      db.exec(statement);
    }
  });

  migrate();
}

module.exports = { runMigrations };
