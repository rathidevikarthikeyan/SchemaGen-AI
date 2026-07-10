export interface Column {
  name: string;
  type: string;
  constraints: string[];
  isPrimaryKey: boolean;
  isForeignKey: boolean;
  references?: {
    table: string;
    column: string;
  };
  description?: string;
}

export interface Table {
  name: string;
  description: string;
  columns: Column[];
  // Positioning for ER Diagram layout (dynamic / draggable)
  x?: number;
  y?: number;
}

export interface Relationship {
  fromTable: string;
  fromColumn: string;
  toTable: string;
  toColumn: string;
  cardinality: 'one-to-one' | 'one-to-many' | 'many-to-many';
  description: string;
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  requestBody?: string;
  responseBody?: string;
}

export interface DatabaseInsight {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  type: 'performance' | 'security' | 'normalization';
}

export interface ProjectSchema {
  id: string;
  name: string;
  prompt: string;
  description: string;
  tables: Table[];
  relationships: Relationship[];
  sqlScript: string;
  apiEndpoints: ApiEndpoint[];
  insights: DatabaseInsight[];
  documentation: string;
  createdAt: string;
}

export type ActiveTabType = 'tables' | 'sql' | 'er' | 'api' | 'insights' | 'docs';
export type ViewMode = 'landing' | 'loading' | 'workspace' | 'dashboard';
