# Real Estate AI Brain Reference Implementation

Production-style reference implementation for a **3-layer AI architecture** built with **TypeScript, Supabase, Claude API, pgvector, and agent orchestration patterns**.

This repository is positioned honestly as a **reference implementation / architecture demo** that mirrors the kind of system design used in real AI-integrated SaaS products. It is intended to demonstrate relevant engineering depth for projects involving:

- Central platform-wide AI orchestration
- Department-specific AI agents with scoped access
- Personal AI assistants for employee workflows
- RAG over operational data
- Supabase + pgvector + TypeScript integration
- Claude API-based reasoning and summarization

## What this demo includes

- **Platform Brain**
  - Routes requests
  - Selects relevant department agents
  - Builds context packets from structured data and vector search
  - Produces decision-ready responses

- **7 Department Agents**
  - Investment
  - Sales
  - Finance
  - HR
  - Marketing
  - Operations
  - Leads

- **Personal AI layer**
  - Drafts responses in a user's preferred tone
  - Maintains lightweight memory summaries
  - Can be extended to learn from sent messages and edits

- **RAG layer**
  - Vector search abstraction with pgvector
  - Retrieval pipeline for company notes, listings, CRM events, SOPs, and meeting summaries

- **Supabase-ready service layer**
  - Typed DB access patterns
  - Example edge function entrypoint
  - Example orchestration flow

## Suggested GitHub positioning

Use language like this in your GitHub description or outreach:

> Production-style reference implementation for a multi-agent AI layer on top of a real-estate operations platform using Claude API, Supabase, TypeScript, and pgvector.

Avoid presenting it as a client’s private live codebase. Present it as a **public architecture demonstration** that shows how you structure this category of system.

## Project structure

```txt
src/
  agents/
  prompts/
  services/
  types/
  index.ts
supabase/
  functions/
    platform-brain/
docs/
  architecture-notes.md
```

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

## Example use cases covered

1. Multi-company AI oversight through Platform Brain
2. Department-scoped responses with prompt isolation
3. Listing description generation from a property record
4. Meeting summary + action item extraction
5. Marketing content generation
6. Personal AI drafting in employee voice
7. Vector retrieval from company knowledge

## Screenshots to create for GitHub

You can run the project locally and capture:
- Terminal showing request routing to department agents
- JSON output for generated listing content
- Example RAG retrieval results from Supabase
- Personal AI draft output in different employee tones
- Architecture diagram from `docs/architecture-notes.md`

## Next steps if you want to extend it

- Add real Supabase SQL migrations
- Add pgvector table creation + embedding pipeline
- Add Edge Function auth middleware
- Add ElevenLabs voice synthesis endpoint
- Add multilingual website chat flow
- Add “AI Agent Meeting” loop for all 7 agents
