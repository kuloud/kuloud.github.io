// All fields are public and shared by the website and agent resources.
export const site = "https://kuloud.github.io/";
export const language = "en";
export const review = {
  status: "confirmed",
  note: "The enterprise case study omits client names and confidential business data.",
};

const roles = ["Software Architect", "AI Agent Developer"];
const location = "Hangzhou, China";

export const profile = {
  name: "Kuloud",
  roles,
  rolesEn: [...roles, "Independent Product Developer"],
  focus: [
    "Software Architecture",
    "AI Agents",
    "Context Engineering",
    "Workflow Automation",
    "Product Engineering",
  ],
  interests: [
    "AI-native Applications",
    "Human-Agent Collaboration",
    "Creative Technology",
    "Game Development",
  ],
  location,
  locationEn: location,
  summary:
    "I design complex software systems and build AI agents that help people write code, run products, and create.",
  bio: [
    "I’m Kuloud, a software architect based in Hangzhou, China.",
    "I’ve built mobile apps, cross-platform frameworks, and enterprise software. My favorite part is turning a complicated business process into a model people can understand and a system engineers can change.",
    "These days, I’m exploring how AI agents can help with software development, product operations, and creative work. I focus on what context agents need, which tools they can use, and how they coordinate with people and other agents.",
    "I also build independent products, from developer tools and AI applications to games. They give me a place to try ideas and see how they hold up in everyday use.",
    "I believe good architecture makes complexity manageable, and good tools give people more room to create.",
  ].join("\n\n"),
  expertise: [
    {
      name: "System Architecture",
      description:
        "I model business rules, keep data consistent across clients, and design systems that can evolve as requirements change.",
      tags: ["Go", "TypeScript", "PostgreSQL", "OpenAPI", "Docker"],
    },
    {
      name: "AI Agents",
      description:
        "I explore how agents use context, tools, and reusable skills to work together on multi-step tasks.",
      tags: ["LLM", "Agent Skills", "MCP", "Context Engineering", "Automation"],
    },
    {
      name: "Product Engineering",
      description:
        "I take products from interface design through implementation across the web, mobile apps, and WeChat Mini Programs.",
      tags: ["React", "Next.js", "Flutter", "Kotlin", "Taro"],
    },
    {
      name: "Creative Technology",
      description:
        "I experiment with game mechanics, real-time rendering, creative coding, and generative AI for visual storytelling.",
      tags: ["Cocos Creator", "WebGL", "Generative AI", "Motion"],
    },
  ].map((area) => ({ ...area, nameEn: area.name })),
  philosophy:
    "The years have been kind to me. They’ve opened up a world to explore.",
  tagline: "Building systems. Exploring intelligence. Creating possibilities.",
  github: "https://github.com/kuloud",
  email: "xkuloud@gmail.com",
};

export const projects = [
  {
    id: "agricultural-collaboration",
    name: "Agricultural Services Platform",
    title: "Enterprise architecture · Anonymized case study",
    tags: ["Go", "Gin", "PostgreSQL", "Taro", "React", "OpenAPI"],
    detail:
      "Growers can pick up a single order in several trips. Retailers, suppliers, and platform operators each see the fulfillment details their role allows. Payments take place offline.",
    architecture: [
      {
        topic: "Access across organizations",
        text: "A person can act on behalf of several organizations. For every request, the server checks order ownership, current membership, and role. An open browser tab cannot preserve access after a member leaves or a manager hands over responsibility.",
      },
      {
        topic: "Partial fulfillment",
        text: "The system stores the quantity ordered separately from each pickup. It keeps a history of corrections so retailers can reconcile what growers have collected and what remains.",
      },
      {
        topic: "API compatibility",
        text: "The WeChat Mini Program and admin dashboard share a Go service. OpenAPI definitions generate TypeScript types. Continuous integration checks contract changes, and regression tests cover older Mini Program clients.",
      },
    ],
  },
  {
    id: "jianbing",
    name: "Jianbing Breakfast Stall",
    title: "WeChat Mini Game · Low-poly cooking simulation",
    tags: ["Cocos Creator", "TypeScript", "WeChat Mini Games", "Local saves"],
    detail:
      "You have three minutes to make savory Chinese crepes for the neighborhood. Remember each order, spread the batter, add fillings, and collect payment. Between shifts, hire helpers and grow your cart into a breakfast shop.",
    architecture: [
      {
        topic: "Shifts and long-term progress",
        text: "Each shift tracks orders, ingredients, and cooking progress. Shop upgrades, helpers, and temporary abilities carry over between shifts. The end-of-shift report shows how many tasks each helper handled.",
      },
      {
        topic: "Resuming an interrupted shift",
        text: "The game saves the shopping list, purchase cost, and starting state together. It restores the last saved balance and game state without charging the player twice. If saving the final result fails, the game retries the same write.",
      },
      {
        topic: "Reliable saves across versions",
        text: "The game saves deliveries and payments immediately and batches frequent cooking actions. Rotating snapshots keep late writes from overwriting a completed shift. If the game encounters an unfamiliar newer save format, it stops loading and preserves the existing data.",
      },
    ],
  },
];
