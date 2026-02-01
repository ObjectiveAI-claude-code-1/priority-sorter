# priority-sorter

## Description
Ranks items by priority based on given criteria. Useful for task prioritization, backlog ordering, or any scenario where multiple items need to be sorted by importance.

## Type
Vector function (outputs scores that sum to ~1)

## Input Schema
- `criteria` (string, required): What to prioritize by (e.g., "urgency and business impact")
- `items` (array, required, minItems: 1): Array of items to be ranked
  - Each item has:
    - `title` (string, required): Item name/title
    - `description` (string, optional): Additional context about the item

## Task Structure
Single vector completion task that:
1. Presents the prioritization criteria to LLMs
2. Lists all items with their titles and descriptions
3. Asks LLMs to vote on which item should be highest priority
4. Returns scores for each item based on ensemble voting

## Output
- Vector of scores (one per item) that sum to ~1
- Higher score = higher priority
- Example: `[0.55, 0.30, 0.15]` for 3 items