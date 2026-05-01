const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { app, BrowserWindow, dialog, ipcMain, shell } = require("electron");
const { getDatabase } = require("../local-runtime/db/client.cjs");
const Papa = require("papaparse");
const XLSX = require("xlsx");
const fs = require("node:fs/promises");
const { profileData } = require("../local-runtime/profiler/data-profiler.cjs");

const isDev = Boolean(process.env.VITE_DEV_SERVER_URL);
const DATA_SOURCE_FILE_FILTERS = [{ name: "Data Files", extensions: ["csv", "xlsx", "xls"] }];

function inferFileType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".csv") {
    return "csv";
  }
  if (ext === ".xlsx" || ext === ".xls") {
    return "excel";
  }
  return null;
}

async function parseCsvFile(filePath) {
  const raw = await fs.readFile(filePath, "utf-8");
  const parsed = Papa.parse(raw, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (value) => value.trim(),
  });

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors[0].message || "Failed to parse CSV file.");
  }

  const rows = Array.isArray(parsed.data) ? parsed.data : [];
  const columns = parsed.meta.fields ?? [];

  return { rows, columns };
}

function parseExcelFile(filePath) {
  const workbook = XLSX.readFile(filePath, { cellDates: true });
  const [firstSheetName] = workbook.SheetNames;
  if (!firstSheetName) {
    throw new Error("Excel file does not contain any sheets.");
  }

  const firstSheet = workbook.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json(firstSheet, {
    defval: null,
    raw: false,
  });
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

  return { rows, columns };
}

async function parseDataSourceFile(filePath, fileType) {
  if (fileType === "csv") {
    return parseCsvFile(filePath);
  }
  if (fileType === "excel") {
    return parseExcelFile(filePath);
  }
  throw new Error("Unsupported file type.");
}

function isTrustedAppUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);

    if (parsed.protocol === "file:") {
      return true;
    }

    if (!isDev) {
      return false;
    }

    return parsed.protocol === "http:" && parsed.hostname === "localhost" && parsed.port === "5173";
  } catch {
    return false;
  }
}

function registerIpc(db) {
  const listWorkspacesStmt = db.prepare(`
    SELECT
      id,
      name,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM workspaces
    ORDER BY datetime(updated_at) DESC
  `);

  const createWorkspaceStmt = db.prepare(`
    INSERT INTO workspaces (id, name, created_at, updated_at)
    VALUES (@id, @name, @createdAt, @updatedAt)
  `);
  const listDataSourcesStmt = db.prepare(`
    SELECT
      id,
      workspace_id AS workspaceId,
      name,
      type,
      file_path AS filePath,
      schema_json AS schemaJson,
      sample_json AS sampleJson,
      row_count AS rowCount,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM data_sources
    WHERE workspace_id = ?
    ORDER BY datetime(updated_at) DESC
  `);
  const createDataSourceStmt = db.prepare(`
    INSERT INTO data_sources (
      id,
      workspace_id,
      name,
      type,
      file_path,
      schema_json,
      sample_json,
      row_count,
      created_at,
      updated_at
    )
    VALUES (
      @id,
      @workspaceId,
      @name,
      @type,
      @filePath,
      @schemaJson,
      @sampleJson,
      @rowCount,
      @createdAt,
      @updatedAt
    )
  `);

  ipcMain.handle("workspace:list", async () => listWorkspacesStmt.all());

  ipcMain.handle("workspace:create", async (_event, name) => {
    const now = new Date().toISOString();
    const workspace = {
      id: randomUUID(),
      name: String(name || "Untitled Workspace").trim(),
      createdAt: now,
      updatedAt: now,
    };

    createWorkspaceStmt.run({
      id: workspace.id,
      name: workspace.name || "Untitled Workspace",
      createdAt: workspace.createdAt,
      updatedAt: workspace.updatedAt,
    });

    return workspace;
  });

  ipcMain.handle("dataSource:list", async (_event, workspaceId) => {
    if (!workspaceId) {
      return [];
    }
    return listDataSourcesStmt.all(String(workspaceId)).map((row) => ({
      ...row,
      schemaJson: JSON.parse(row.schemaJson),
      sampleJson: JSON.parse(row.sampleJson),
    }));
  });

  ipcMain.handle("files:importDataSource", async (_event, workspaceId) => {
    if (!workspaceId) {
      return { ok: false, message: "Select a workspace before adding a data source." };
    }

    const pickResult = await dialog.showOpenDialog({
      title: "Select CSV or Excel file",
      properties: ["openFile"],
      filters: DATA_SOURCE_FILE_FILTERS,
    });

    if (pickResult.canceled || pickResult.filePaths.length === 0) {
      return { ok: false, message: "File selection cancelled." };
    }

    const selectedFilePath = pickResult.filePaths[0];
    const fileType = inferFileType(selectedFilePath);
    if (!fileType) {
      return { ok: false, message: "Only CSV and Excel files are supported." };
    }

    const parsed = await parseDataSourceFile(selectedFilePath, fileType);
    const profiledColumns = profileData(parsed.rows, parsed.columns);
    const now = new Date().toISOString();
    const baseName = path.basename(selectedFilePath);
    const dataSource = {
      id: randomUUID(),
      workspaceId: String(workspaceId),
      name: baseName,
      type: fileType,
      filePath: selectedFilePath,
      schemaJson: JSON.stringify({
        columns: profiledColumns,
      }),
      sampleJson: JSON.stringify(parsed.rows.slice(0, 20)),
      rowCount: parsed.rows.length,
      createdAt: now,
      updatedAt: now,
    };

    createDataSourceStmt.run(dataSource);

    return {
      ok: true,
      message: `Imported ${baseName} (${parsed.rows.length} rows).`,
      dataSource: {
        ...dataSource,
        schemaJson: JSON.parse(dataSource.schemaJson),
        sampleJson: JSON.parse(dataSource.sampleJson),
      },
    };
  });

  ipcMain.handle("ai:generateDashboardPlaceholder", async (_event, prompt) => ({
    ok: true,
    prompt,
    message: "Mock dashboard generation will be implemented in the next step.",
  }));
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1560,
    height: 980,
    minWidth: 1200,
    minHeight: 760,
    title: "DashForge",
    backgroundColor: "#090b10",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    // Keep app content in the main window; open external links in the system browser.
    if (/^https?:\/\//.test(url)) {
      void shell.openExternal(url);
    }
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (event, url) => {
    if (!isTrustedAppUrl(url)) {
      event.preventDefault();
    }
  });

  if (isDev && process.env.VITE_DEV_SERVER_URL) {
    void win.loadURL(process.env.VITE_DEV_SERVER_URL);
    return;
  }

  void win.loadFile(path.join(app.getAppPath(), "dist", "index.html"));
}

app.whenReady().then(() => {
  const db = getDatabase(app);
  registerIpc(db);
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
