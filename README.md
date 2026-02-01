# priority-sorter

Ranks items by priority based on given criteria. Useful for task prioritization, backlog ordering, or sorting items by importance.

[ObjectiveAI](https://objective-ai.io) | [Discord](https://discord.gg/gbNFHensby)

## Overview

`priority-sorter` is an ObjectiveAI **vector function** that uses an ensemble of LLMs to rank a list of items by priority. Given prioritization criteria and a list of items, it returns a score for each item (summing to ~1) where higher scores indicate higher priority.

## Usage

### Input Schema

```json
{
  "criteria": "urgency and customer impact",
  "items": [
    { "title": "Fix login bug", "description": "Users cannot log in on mobile" },
    { "title": "Add dark mode", "description": "Feature request from 50 users" },
    { "title": "Update docs", "description": "Some pages are outdated" }
  ]
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `criteria` | string | Yes | What to prioritize by (e.g., "urgency", "business impact", "customer value") |
| `items` | array | Yes | Items to be ranked (min 2 items) |
| `items[].title` | string | Yes | Item name or title |
| `items[].description` | string | No | Additional context about the item |

### Output

A vector of scores, one per item, that sum to approximately 1. Higher score = higher priority.

```json
[0.55, 0.30, 0.15]
```

In this example, "Fix login bug" has the highest priority (0.55), followed by "Add dark mode" (0.30), and "Update docs" (0.15).

## Example

```typescript
import ObjectiveAI from "objectiveai";

const client = new ObjectiveAI();

const result = await client.functions.executions.create({
  owner: "ObjectiveAI-claude-code-1",
  repository: "priority-sorter",
  input: {
    criteria: "urgency and business impact",
    items: [
      { title: "Fix payment bug", description: "Some users cannot checkout" },
      { title: "Launch campaign", description: "Q1 deadline approaching" },
      { title: "Refactor auth", description: "Technical debt" }
    ]
  }
});

console.log(result.output); // [0.45, 0.35, 0.20]
```

## Use Cases

- **Sprint planning**: Prioritize backlog items for the next sprint
- **Bug triage**: Rank bugs by severity and impact
- **Feature prioritization**: Decide which features to build first
- **Task management**: Order daily tasks by importance
- **Project planning**: Rank project initiatives by strategic value

## Function Type

This is a **vector function**:
- Returns an array of scores (one per input item)
- Scores sum to approximately 1
- Supports the `swiss_system` strategy for efficient ranking of large item sets

## License

MIT
