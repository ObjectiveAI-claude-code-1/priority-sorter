import { Functions } from "objectiveai";

export const Function: Functions.RemoteFunction = {
  type: "vector.function",
  input_maps: null,
  description:
    "Ranks items by priority based on given criteria. Useful for task prioritization, backlog ordering, or sorting items by importance.",
  changelog: null,
  input_schema: {
    type: "object",
    properties: {
      criteria: {
        type: "string",
        description:
          "What to prioritize by (e.g., 'urgency and business impact')",
      },
      items: {
        type: "array",
        description: "Items to be ranked by priority",
        minItems: 1,
        items: {
          type: "object",
          properties: {
            title: {
              type: "string",
              description: "Item name or title",
            },
            description: {
              type: "string",
              description: "Additional context about the item",
            },
          },
          required: ["title"],
        },
      },
    },
    required: ["criteria", "items"],
  },
  tasks: [
    {
      type: "vector.completion",
      skip: null,
      map: null,
      messages: [
        {
          role: "user",
          content: {
            $jmespath:
              "join('', ['Based on the following criteria: ', input.criteria, ', which item should be the highest priority?\n\nItems:\n- ', join('\n- ', input.items[].title)])",
          },
        },
      ],
      tools: null,
      responses: {
        $jmespath: "input.items[].title",
      },
    },
  ],
  output: {
    $jmespath: "tasks[0].scores",
  },
  output_length: {
    $jmespath: "length(input.items)",
  },
  input_split: {
    $jmespath:
      "zip_map(&{criteria: @[1], items: [@[0]]}, [input.items, repeat(input.criteria, length(input.items))])",
  },
  input_merge: {
    $jmespath:
      "{criteria: input[0].criteria, items: input[].items[]}",
  },
};
