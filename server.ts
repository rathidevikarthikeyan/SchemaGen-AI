import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = 3000;

// Initialize Gemini API securely server-side
const apiKey = process.env.GEMINI_API_KEY?.trim();
const isValidKey = apiKey && apiKey !== "" && apiKey !== "undefined" && !apiKey.startsWith("YOUR_");
const ai = isValidKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// JSON Schema definition for schema generation
const schemaDefinition = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: "Descriptive name of the database/project (e.g., 'Hospital Management Hub', 'Hyperlocal Food Delivery Network'). Keep it modern and professional."
    },
    description: {
      type: Type.STRING,
      description: "A professional, concise 1-2 sentence description explaining the scope and architectural solution of the designed database."
    },
    tables: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description: "Table name in lowercase snake_case (e.g., 'patient_records', 'order_items')."
          },
          description: {
            type: Type.STRING,
            description: "A short, descriptive overview of the entity and its role."
          },
          columns: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: {
                  type: Type.STRING,
                  description: "Column name in lowercase snake_case (e.g., 'email', 'created_at', 'physician_id')."
                },
                type: {
                  type: Type.STRING,
                  description: "Precise SQL type (e.g., 'SERIAL', 'VARCHAR(255)', 'UUID', 'TIMESTAMP WITH TIME ZONE', 'INTEGER', 'NUMERIC(10,2)', 'BOOLEAN')."
                },
                constraints: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Applicable constraints, e.g., ['PRIMARY KEY'], ['NOT NULL'], ['UNIQUE'], ['DEFAULT NOW()'], ['CHECK (age >= 0)']."
                },
                isPrimaryKey: { type: Type.BOOLEAN },
                isForeignKey: { type: Type.BOOLEAN },
                references: {
                  type: Type.OBJECT,
                  properties: {
                    table: { type: Type.STRING, description: "Referenced table name in snake_case" },
                    column: { type: Type.STRING, description: "Referenced column name (e.g., 'id')" }
                  }
                },
                description: {
                  type: Type.STRING,
                  description: "Simple business or functional description of the column."
                }
              },
              required: ["name", "type", "constraints", "isPrimaryKey", "isForeignKey"]
            }
          }
        },
        required: ["name", "description", "columns"]
      }
    },
    relationships: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          fromTable: { type: Type.STRING, description: "Table initiating the link (e.g. 'orders')" },
          fromColumn: { type: Type.STRING, description: "Foreign key column name (e.g. 'user_id')" },
          toTable: { type: Type.STRING, description: "Table being referenced (e.g. 'users')" },
          toColumn: { type: Type.STRING, description: "Primary key referenced (e.g. 'id')" },
          cardinality: {
            type: Type.STRING,
            enum: ["one-to-one", "one-to-many", "many-to-many"],
            description: "The cardinality of the relationship."
          },
          description: {
            type: Type.STRING,
            description: "Short business explanation of the relationship."
          }
        },
        required: ["fromTable", "fromColumn", "toTable", "toColumn", "cardinality", "description"]
      }
    },
    sqlScript: {
      type: Type.STRING,
      description: "The clean, complete, fully-formatted SQL script containing CREATE TABLE statements, appropriate indexes, foreign key constraints (via ALTER TABLE or inline), and beautiful comments. Include 5-10 rows of highly realistic insert seed data so the user can query it immediately."
    },
    apiEndpoints: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          method: { type: Type.STRING, enum: ["GET", "POST", "PUT", "DELETE"] },
          path: { type: Type.STRING, description: "Express-style endpoint path (e.g., '/api/v1/patients/:id/vitals')." },
          description: { type: Type.STRING, description: "Description of the operation." },
          requestBody: { type: Type.STRING, description: "Formatted JSON string representing the request body schema/example if applicable. Empty string for GET/DELETE." },
          responseBody: { type: Type.STRING, description: "Formatted JSON string representing a realistic success response payload." }
        },
        required: ["method", "path", "description", "responseBody"]
      }
    },
    insights: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Concise title, e.g., 'UUID as Primary Key' or 'Missing Index on Email'" },
          description: { type: Type.STRING, description: "Deep architectural reason for the suggestion and how to implement it." },
          impact: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
          type: { type: Type.STRING, enum: ["performance", "security", "normalization"] }
        },
        required: ["title", "description", "impact", "type"]
      }
    },
    documentation: {
      type: Type.STRING,
      description: "A comprehensive markdown guide explaining this database's architectural guidelines, design choices, normalization state, index choices, scaling recommendations, and detailed data security tips."
    }
  },
  required: [
    "name",
    "description",
    "tables",
    "relationships",
    "sqlScript",
    "apiEndpoints",
    "insights",
    "documentation"
  ]
};

// Helper to handle generation with a fallback model if the primary model is busy or unavailable
async function generateContentWithFallback(params: {
  contents: string;
  systemInstruction: string;
  responseSchema: any;
  temperature: number;
}) {
  if (!ai) throw new Error("Google Gen AI client is not initialized.");
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: params.contents,
      config: {
        systemInstruction: params.systemInstruction,
        responseMimeType: "application/json",
        responseSchema: params.responseSchema,
        temperature: params.temperature,
      },
    });
    return response;
  } catch (primaryError: any) {
    console.warn("Primary model gemini-3.5-flash failed, attempting fallback to gemini-flash-latest...", primaryError);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-flash-latest",
        contents: params.contents,
        config: {
          systemInstruction: params.systemInstruction,
          responseMimeType: "application/json",
          responseSchema: params.responseSchema,
          temperature: params.temperature,
        },
      });
      return response;
    } catch (fallbackError: any) {
      console.warn("Fallback model gemini-flash-latest also failed, attempting tertiary fallback to gemini-3.1-flash-lite...", fallbackError);
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.1-flash-lite",
          contents: params.contents,
          config: {
            systemInstruction: params.systemInstruction,
            responseMimeType: "application/json",
            responseSchema: params.responseSchema,
            temperature: params.temperature,
          },
        });
        return response;
      } catch (tertiaryError: any) {
        console.error("Tertiary model gemini-3.1-flash-lite also failed:", tertiaryError);
        throw primaryError;
      }
    }
  }
}

// POST route to generate a new database architecture
app.post("/api/generate", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "Please provide a valid project description." });
  }

  if (!ai) {
    return res.status(503).json({
      error: "Gemini API key is not configured. (1) If running inside Google AI Studio, please add your GEMINI_API_KEY in the Secrets panel on the left/top. (2) If running locally in VS Code, please create a `.env` file at the root of the project containing: GEMINI_API_KEY=your_actual_key_here",
    });
  }

  try {
    const systemInstruction = `You are an elite principal database architect, data scientist, and database performance tuning engineer.
Your task is to analyze the user's project idea and design a pristine, highly normalized, production-grade database schema.

Design rules:
1. Select appropriate column types (UUID, TIMESTAMP WITH TIME ZONE, VARCHAR, NUMERIC, etc.).
2. Add realistic, professional table schemas. Avoid overly simplistic structures.
3. Establish robust foreign key relationships, defining matching primary-to-foreign key columns clearly.
4. Compose perfect, execution-ready SQL code incorporating indexes for foreign key search columns, audit columns, and descriptive comments.
5. Create comprehensive REST API designs detailing real requests and responses.
6. Share highly customized, actionable insights on database optimization (e.g. query optimization, security safeguards, backup protocols).
7. Create highly descriptive, production-level, structured markdown documentation.`;

    const userPrompt = `Design a comprehensive database architecture for the following project: "${prompt}".`;

    const response = await generateContentWithFallback({
      contents: userPrompt,
      systemInstruction,
      responseSchema: schemaDefinition,
      temperature: 0.2,
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from the database design engine.");
    }

    const parsedData = JSON.parse(text);
    return res.json(parsedData);
  } catch (error: any) {
    console.error("SchemaGen API Error:", error);
    return res.status(500).json({
      error: error.message || "Failed to generate database schema. Please try again.",
    });
  }
});

// POST route to refine an existing database architecture
app.post("/api/refine", async (req, res) => {
  const { currentSchema, instruction } = req.body;

  if (!currentSchema || !instruction) {
    return res.status(400).json({ error: "Missing current schema or refinement instructions." });
  }

  if (!ai) {
    return res.status(503).json({
      error: "Gemini API key is not configured. (1) If running inside Google AI Studio, please add your GEMINI_API_KEY in the Secrets panel on the left/top. (2) If running locally in VS Code, please create a `.env` file at the root of the project containing: GEMINI_API_KEY=your_actual_key_here",
    });
  }

  try {
    const systemInstruction = `You are an elite principal database architect.
You are given an existing database schema design (in JSON) and a user instruction to refine, expand, or adjust it.
Your goal is to parse the schema, perform the modifications perfectly, update any affected tables, columns, foreign keys, relationships, SQL scripts, API endpoints, insights, and documentation, and return the newly updated architecture matching the exact same JSON schema.

Do NOT break existing tables or columns unless the user explicitly requested it. Always maintain high data integrity. Ensure the output is perfectly formed JSON matching the schema.`;

    const userPrompt = `Existing Database Schema:
${JSON.stringify(currentSchema, null, 2)}

Refinement Instructions:
"${instruction}"`;

    const response = await generateContentWithFallback({
      contents: userPrompt,
      systemInstruction,
      responseSchema: schemaDefinition,
      temperature: 0.15,
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from the database refinement engine.");
    }

    const parsedData = JSON.parse(text);
    return res.json(parsedData);
  } catch (error: any) {
    console.error("SchemaGen Refinement API Error:", error);
    return res.status(500).json({
      error: error.message || "Failed to refine database schema. Please try again.",
    });
  }
});

// Configure Vite middleware or static files serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SchemaGen AI full-stack server running on http://localhost:${PORT}`);
  });
}

startServer();
