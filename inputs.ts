import { ExampleInput } from "./exampleInput";

export const Inputs: ExampleInput[] = [
  // 1. Two items with descriptions
  {
    value: {
      criteria: "business impact and urgency",
      items: [
        { title: "Launch marketing campaign", description: "Q1 deadline approaching" },
        { title: "Fix payment bug", description: "Some users cannot checkout" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: business impact and urgency, which item should be the highest priority?\n\nItems:\n- Launch marketing campaign\n- Fix payment bug",
          },
        ],
        responses: ["Launch marketing campaign", "Fix payment bug"],
      },
    ],
    outputLength: 2,
  },
  // 2. Three items - classic task prioritization
  {
    value: {
      criteria: "customer impact",
      items: [
        { title: "Add dark mode", description: "Requested by 50 users" },
        { title: "Fix login issue", description: "Affects 5% of users" },
        { title: "Update documentation", description: "Some guides are outdated" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: customer impact, which item should be the highest priority?\n\nItems:\n- Add dark mode\n- Fix login issue\n- Update documentation",
          },
        ],
        responses: ["Add dark mode", "Fix login issue", "Update documentation"],
      },
    ],
    outputLength: 3,
  },
  // 3. Items without descriptions
  {
    value: {
      criteria: "importance for team productivity",
      items: [
        { title: "Set up CI/CD pipeline" },
        { title: "Write unit tests" },
        { title: "Refactor legacy code" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: importance for team productivity, which item should be the highest priority?\n\nItems:\n- Set up CI/CD pipeline\n- Write unit tests\n- Refactor legacy code",
          },
        ],
        responses: ["Set up CI/CD pipeline", "Write unit tests", "Refactor legacy code"],
      },
    ],
    outputLength: 3,
  },
  // 4. Mixed - some with descriptions, some without
  {
    value: {
      criteria: "risk reduction",
      items: [
        { title: "Security audit", description: "Annual compliance requirement" },
        { title: "Backup system upgrade" },
        { title: "Update dependencies", description: "Several have known vulnerabilities" },
        { title: "Performance monitoring" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: risk reduction, which item should be the highest priority?\n\nItems:\n- Security audit\n- Backup system upgrade\n- Update dependencies\n- Performance monitoring",
          },
        ],
        responses: ["Security audit", "Backup system upgrade", "Update dependencies", "Performance monitoring"],
      },
    ],
    outputLength: 4,
  },
  // 5. Five items - larger set
  {
    value: {
      criteria: "revenue potential",
      items: [
        { title: "Premium tier launch", description: "New pricing model" },
        { title: "Enterprise features", description: "SSO and audit logs" },
        { title: "API improvements", description: "Better rate limits and docs" },
        { title: "Mobile app", description: "iOS and Android" },
        { title: "Referral program", description: "User growth initiative" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: revenue potential, which item should be the highest priority?\n\nItems:\n- Premium tier launch\n- Enterprise features\n- API improvements\n- Mobile app\n- Referral program",
          },
        ],
        responses: ["Premium tier launch", "Enterprise features", "API improvements", "Mobile app", "Referral program"],
      },
    ],
    outputLength: 5,
  },
  // 6. Personal task prioritization
  {
    value: {
      criteria: "deadline proximity and effort required",
      items: [
        { title: "Finish quarterly report", description: "Due tomorrow" },
        { title: "Review pull requests", description: "3 PRs waiting" },
        { title: "Prepare presentation", description: "Due next week" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: deadline proximity and effort required, which item should be the highest priority?\n\nItems:\n- Finish quarterly report\n- Review pull requests\n- Prepare presentation",
          },
        ],
        responses: ["Finish quarterly report", "Review pull requests", "Prepare presentation"],
      },
    ],
    outputLength: 3,
  },
  // 7. Simple criteria, many items
  {
    value: {
      criteria: "cost effectiveness",
      items: [
        { title: "Cloud migration" },
        { title: "Hire contractors" },
        { title: "Buy new tools" },
        { title: "Train existing team" },
        { title: "Outsource QA" },
        { title: "Automate testing" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: cost effectiveness, which item should be the highest priority?\n\nItems:\n- Cloud migration\n- Hire contractors\n- Buy new tools\n- Train existing team\n- Outsource QA\n- Automate testing",
          },
        ],
        responses: ["Cloud migration", "Hire contractors", "Buy new tools", "Train existing team", "Outsource QA", "Automate testing"],
      },
    ],
    outputLength: 6,
  },
  // 8. Technical debt prioritization
  {
    value: {
      criteria: "impact on developer velocity",
      items: [
        { title: "Upgrade Node.js", description: "Currently on deprecated version" },
        { title: "Add TypeScript", description: "Improve type safety" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: impact on developer velocity, which item should be the highest priority?\n\nItems:\n- Upgrade Node.js\n- Add TypeScript",
          },
        ],
        responses: ["Upgrade Node.js", "Add TypeScript"],
      },
    ],
    outputLength: 2,
  },
  // 9. Long descriptions
  {
    value: {
      criteria: "strategic importance for company growth",
      items: [
        {
          title: "International expansion",
          description: "Open offices in Europe and Asia to capture new markets and diversify revenue streams",
        },
        {
          title: "Product redesign",
          description: "Complete UI/UX overhaul based on customer feedback to improve retention and reduce churn",
        },
        {
          title: "Partnership program",
          description: "Establish strategic partnerships with complementary service providers for mutual growth",
        },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: strategic importance for company growth, which item should be the highest priority?\n\nItems:\n- International expansion\n- Product redesign\n- Partnership program",
          },
        ],
        responses: ["International expansion", "Product redesign", "Partnership program"],
      },
    ],
    outputLength: 3,
  },
  // 10. Short simple criteria
  {
    value: {
      criteria: "fun",
      items: [
        { title: "Team hackathon" },
        { title: "Office party" },
        { title: "Game tournament" },
        { title: "Lunch outing" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: fun, which item should be the highest priority?\n\nItems:\n- Team hackathon\n- Office party\n- Game tournament\n- Lunch outing",
          },
        ],
        responses: ["Team hackathon", "Office party", "Game tournament", "Lunch outing"],
      },
    ],
    outputLength: 4,
  },
  // 11. Edge case - very long criteria
  {
    value: {
      criteria: "balance between short-term wins and long-term strategic value while considering resource constraints and team capacity",
      items: [
        { title: "Quick bug fixes", description: "Low effort, immediate impact" },
        { title: "Architecture overhaul", description: "High effort, future benefits" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: balance between short-term wins and long-term strategic value while considering resource constraints and team capacity, which item should be the highest priority?\n\nItems:\n- Quick bug fixes\n- Architecture overhaul",
          },
        ],
        responses: ["Quick bug fixes", "Architecture overhaul"],
      },
    ],
    outputLength: 2,
  },
  // 12. Empty description string (explicitly empty vs absent)
  {
    value: {
      criteria: "priority",
      items: [
        { title: "Task with empty description", description: "" },
        { title: "Task with normal description", description: "Normal" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: priority, which item should be the highest priority?\n\nItems:\n- Task with empty description\n- Task with normal description",
          },
        ],
        responses: ["Task with empty description", "Task with normal description"],
      },
    ],
    outputLength: 2,
  },
  // 13. Very long title
  {
    value: {
      criteria: "feasibility",
      items: [
        { title: "Implement comprehensive user authentication system with multi-factor authentication, OAuth integration, and session management" },
        { title: "Short task" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: feasibility, which item should be the highest priority?\n\nItems:\n- Implement comprehensive user authentication system with multi-factor authentication, OAuth integration, and session management\n- Short task",
          },
        ],
        responses: ["Implement comprehensive user authentication system with multi-factor authentication, OAuth integration, and session management", "Short task"],
      },
    ],
    outputLength: 2,
  },
  // 14. Single character strings (minimal edge case)
  {
    value: {
      criteria: "X",
      items: [
        { title: "A" },
        { title: "B" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: X, which item should be the highest priority?\n\nItems:\n- A\n- B",
          },
        ],
        responses: ["A", "B"],
      },
    ],
    outputLength: 2,
  },
  // 15. Special characters in strings
  {
    value: {
      criteria: "user impact & feasibility (cost/benefit)",
      items: [
        { title: "Fix bug #123: login failure", description: "Users see 'Error 500' message" },
        { title: "Add i18n support", description: "Support for Japanese and Korean" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: user impact & feasibility (cost/benefit), which item should be the highest priority?\n\nItems:\n- Fix bug #123: login failure\n- Add i18n support",
          },
        ],
        responses: ["Fix bug #123: login failure", "Add i18n support"],
      },
    ],
    outputLength: 2,
  },
  // 16. Larger array (10 items)
  {
    value: {
      criteria: "urgency",
      items: [
        { title: "Item 1" },
        { title: "Item 2" },
        { title: "Item 3" },
        { title: "Item 4" },
        { title: "Item 5" },
        { title: "Item 6" },
        { title: "Item 7" },
        { title: "Item 8" },
        { title: "Item 9" },
        { title: "Item 10" },
      ],
    },
    compiledTasks: [
      {
        type: "vector.completion",
        messages: [
          {
            role: "user",
            content:
              "Based on the following criteria: urgency, which item should be the highest priority?\n\nItems:\n- Item 1\n- Item 2\n- Item 3\n- Item 4\n- Item 5\n- Item 6\n- Item 7\n- Item 8\n- Item 9\n- Item 10",
          },
        ],
        responses: ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5", "Item 6", "Item 7", "Item 8", "Item 9", "Item 10"],
      },
    ],
    outputLength: 10,
  },
];
