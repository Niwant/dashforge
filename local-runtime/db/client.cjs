const path = require("node:path");
const Database = require("better-sqlite3");
const { runMigrations } = require("./migrations.cjs");

let dbInstance;

function getDatabase(app) {
  if (dbInstance) {
    return dbInstance;
  }

  const dbPath = path.join(app.getPath("userData"), "datadesk.sqlite");
  const db = new Database(dbPath);

  runMigrations(db);

  dbInstance = db;
  return dbInstance;
}

module.exports = { getDatabase };
