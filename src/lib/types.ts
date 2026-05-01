export type Workspace = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt?: string;
};

export type DataSourceColumnProfile = {
  name: string;
  inferredType: "string" | "number" | "date" | "boolean" | "unknown";
  nullableCount: number;
  uniqueCount: number;
  sampleValues: unknown[];
  min: number | string | null;
  max: number | string | null;
};

export type DataSource = {
  id: string;
  workspaceId: string;
  name: string;
  type: "csv" | "excel";
  filePath: string;
  schemaJson: { columns: DataSourceColumnProfile[] };
  sampleJson: Record<string, unknown>[];
  rowCount: number;
  createdAt: string;
  updatedAt: string;
};

export type DataSourceMutationResponse = {
  ok: boolean;
  message: string;
  dataSource?: DataSource;
};

export type ElectronApi = {
  listWorkspaces: () => Promise<Workspace[]>;
  createWorkspace: (name: string) => Promise<Workspace>;
  listDataSources: (workspaceId: string) => Promise<DataSource[]>;
  importDataSource: (workspaceId: string | null) => Promise<DataSourceMutationResponse>;
  generateDashboardPlaceholder: (
    prompt: string,
  ) => Promise<{ ok: boolean; prompt: string; message: string }>;
};
