# Architecture Notes

## 3-Layer AI Brain

### 1) Platform Brain
A top-level orchestrator that:
- Understands cross-company context
- Determines which department agents to involve
- Pulls memory and retrieval context
- Produces a final response with rationale and next steps

### 2) Department Agents
Specialists with:
- Domain-specific prompts
- Scoped DB access
- Domain retrieval filters
- Controlled output contracts

### 3) Personal AI
User-specific assistant with:
- Communication style profile
- Drafting preferences
- Personal memory summary
- Assistive automation hooks

## Core patterns
- Prompt isolation per department
- RAG first, generation second
- Structured outputs whenever possible
- Model-agnostic orchestration layer
- Human review for high-risk actions
