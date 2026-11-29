---
name: system-flow
description: >
  Standard operating procedures and architecture rules for the Frontend to API Route data flow.
  Covers Next.js App Router conventions, fetching patterns, API route structure, database connection,
  error handling, and response formats.
  Apply whenever building new API routes or connecting frontend components to the backend in this project.
---

# Frontend to API Route Flow — Architecture Rules

This document outlines the standard rules and patterns for the flow of data between the Next.js frontend components and the Next.js App Router API endpoints (`app/api/*`).

## 1. Frontend Data Fetching Rules

### Client Components
- Use standard React fetching patterns (e.g., `fetch` API, or libraries like SWR/React Query if installed) when fetching data from client components (`"use client"`).
- Always handle loading and error states explicitly to ensure robust UX.
- Build query strings securely using `URLSearchParams` for GET requests.

### Server Components
- If data is required for initial render, fetch it directly in the Server Component.
- Pass fetched data as props to Client Components if interactivity is needed.
- Server Components don't need to call the project's own API routes; instead, they can directly interact with the database using models and `dbConnect()`. 

## 2. API Route Structure (App Router)

### Endpoint Conventions
- Routes should be defined inside `app/api/<resource>/route.ts`.
- Export named async functions corresponding to the HTTP methods (e.g., `export async function GET(req: NextRequest) { ... }`, `POST`, `PUT`, `DELETE`).

### Request Handling
- Always type the request as `NextRequest` from `next/server`.
- For GET requests, extract parameters using `req.nextUrl.searchParams`.
- For POST/PUT requests, safely parse the JSON body using `await req.json()`.

## 3. Database Connection & Models

### Connection Setup
- Ensure `await dbConnect();` is called at the very beginning of the API route handler, inside the `try` block, before any database operations.
- This ensures a stable connection to MongoDB (via Mongoose) and avoids timeout or unhandled promise errors.

### Mongoose Models
- Import models from `@/models/<ModelName>`.
- Use Mongoose queries appropriately (e.g., `find`, `findById`, `create`, `findByIdAndUpdate`).
- For read-only operations (GET), consider using `.lean()` to return plain JavaScript objects, improving performance.

## 4. Error Handling and Response Format

### Uniform Response Structure
- Always return a `NextResponse` from `next/server`.
- Use a consistent JSON response structure:
  - **Success**: `{ success: true, data: <payload>, message?: "Optional message" }`
  - **Error**: `{ success: false, error: "Error description" }`

### Try/Catch Blocks
- Wrap the entire logic of an API route in a `try...catch` block.
- In the catch block, log the error using `console.error` and return a generic `500` error, or a specific status code if the error type is known.

```typescript
// Example Generic API Route Structure
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import YourModel from '@/models/YourModel';

export async function GET(req: NextRequest) {
  try {
    await dbConnect(); // Crucial step

    const searchParams = req.nextUrl.searchParams;
    const filterId = searchParams.get('id');

    const query: any = {};
    if (filterId) query._id = filterId;

    const results = await YourModel.find(query).lean();

    return NextResponse.json({
      success: true,
      data: results,
    });
  } catch (error: any) {
    console.error('Error fetching data:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch data' },
      { status: 500 }
    );
  }
}
```

## 5. Middleware and Security Considerations

### Validation
- Always validate required fields and expected data types from the request body or query parameters before performing database operations.
- Return `400 Bad Request` early if validation fails.

### Authentication & Authorization
- For protected routes, ensure you verify the user's session (e.g., via NextAuth or Supabase auth, as applicable to the project).
- Reject unauthorized requests with a `401 Unauthorized` or `403 Forbidden` response.

## Summary Checklist
- [ ] NextRequest and NextResponse are used.
- [ ] `await dbConnect();` is called at the top of the route handler.
- [ ] The JSON request body is properly awaited and validated.
- [ ] Query parameters are safely extracted via `req.nextUrl.searchParams`.
- [ ] The response format is uniformly `{ success: boolean, data?: any, error?: string }`.
- [ ] Comprehensive error handling is in place with informative status codes (400, 401, 404, 500).
