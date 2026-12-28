/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export interface FlowSteps { kind: 'redact' | 'govern' | 'search'; title: string; steps: [string, string][]; }
export interface Solution { slug: string; name: string; full?: string; look: string; side?: string; product: string; line: string; intro: string; feats: [string, string][]; more: [string, string][]; flow?: FlowSteps; path: string; }
export interface Product { name: string; href: string; line: string; path: string; }
export interface Article { slug: string; date: string; title: string; brief: string; body: string[]; path: string; }
export interface PageMeta { title: string; description: string; bodyClass: string; scripts: string[]; }
export const solutions: Solution[] = [
  {
    "slug": "data-mapping",
    "name": "Data mapping",
    "look": "mapping",
    "product": "4ig",
    "line": "See where your data lives.",
    "intro": "You cannot protect what you cannot see. 4iG finds, sorts and documents the data across your systems, then shows how it moves from collection to storage and use.",
    "feats": [
      [
        "Connects to what you use",
        "More than 50 connectors, including Microsoft 365, Google Workspace and Salesforce."
      ],
      [
        "Looks inside in place",
        "Reads metadata and full content where the data sits. No migration first."
      ],
      [
        "Finds the hidden risk",
        "Spots sensitive data and leftovers, even in scanned pages, with OCR."
      ],
      [
        "Turns the map into action",
        "Move, export, archive or delete by your own rules, with a record of every step."
      ]
    ],
    "more": [
      [
        "Explains what it finds",
        "Sentiment analysis, your own categories and GenAI show what the data is about."
      ],
      [
        "Shows how data flows",
        "Visual maps reveal how data moves, what depends on what, and where the weak points are."
      ],
      [
        "Ready for privacy laws",
        "Supports work under GDPR, CCPA, Virginia’s CDPA and HIPAA."
      ],
      [
        "Helps with big changes",
        "Gives you a clear picture before a migration or an integration project."
      ]
    ],
    "path": "/solutions/data-mapping"
  },
  {
    "slug": "unified-information-governance",
    "name": "Information governance",
    "full": "Unified information governance",
    "look": "core",
    "product": "4ig",
    "line": "One place to govern everything.",
    "intro": "Information governance is business strategy. 4iG gives you one view of all your data, so you know what you have and can act on it.",
    "feats": [
      [
        "A single source of truth",
        "One complete view of information from many systems, easy to reach and act on."
      ],
      [
        "Control from start to finish",
        "AI organizes the data, then helps you classify, find, protect or delete it."
      ],
      [
        "Compliance that keeps up",
        "Apply policy across huge volumes and deal with risk in real time."
      ],
      [
        "Room to grow",
        "Protect revenue and reputation without slowing the business down."
      ]
    ],
    "more": [
      [
        "Less time, lower cost",
        "Spend less on the daily work of risk and compliance."
      ],
      [
        "A compliance program that works",
        "Helps you meet regulations with less effort."
      ],
      [
        "Better decisions",
        "Data from many sources becomes facts people can use."
      ]
    ],
    "flow": {
      "kind": "govern",
      "title": "This is how data should work",
      "steps": [
        [
          "Identify and organize",
          "Build a living map of your data, structured or not, from every source."
        ],
        [
          "Collect and transform",
          "Read it all, whatever the source, and turn it into one clear form."
        ],
        [
          "One joined-up view",
          "A single picture across the company, ready for any governance question."
        ],
        [
          "Add intelligence",
          "AI connects people, places, ideas and messages, and marks what is sensitive."
        ],
        [
          "Search and analyze",
          "See patterns, links and key facts at a scale no team could read by hand."
        ],
        [
          "Take action",
          "Solve problems in governance, compliance, privacy and security, GDPR included."
        ]
      ]
    },
    "path": "/solutions/unified-information-governance"
  },
  {
    "slug": "unified-archival",
    "name": "Archival",
    "full": "Unified archival",
    "look": "hall",
    "product": "4ig",
    "line": "Keep it safe. Find it fast.",
    "intro": "Old data still matters, until you cannot find it. 4iG brings archives from different systems and formats together, with your own policies and access controls applied.",
    "feats": [
      [
        "One way in",
        "A single point of access to everything you have archived."
      ],
      [
        "Less to store",
        "Removes duplicates and compresses what is left, so storage costs fall."
      ],
      [
        "Quick answers",
        "Search the whole archive from one screen."
      ],
      [
        "Steady routines",
        "Automated steps replace manual work and the mistakes that come with it."
      ]
    ],
    "more": [
      [
        "No more silos",
        "One archive for every team means less repeated work."
      ],
      [
        "Dashboards you can shape",
        "See everything you have archived, arranged your way."
      ],
      [
        "Clears the clutter",
        "Removes redundant, obsolete and trivial files, so you need less storage."
      ],
      [
        "Grows with you",
        "Keeps up as volumes and needs change."
      ]
    ],
    "path": "/solutions/unified-archival"
  },
  {
    "slug": "data-retention",
    "name": "Retention",
    "full": "Data retention",
    "look": "sand",
    "side": "left",
    "product": "4ig",
    "line": "Keep it as long as the law says. No longer.",
    "intro": "Every country and industry has its own rules on how long to keep data. 4iG helps you write those rules once and apply them everywhere.",
    "feats": [
      [
        "Ready-made templates",
        "Start from a large library of templates based on regulations around the world."
      ],
      [
        "Policies that fit you",
        "Shape each policy to your needs, on your premises or in the cloud."
      ],
      [
        "Checks that run themselves",
        "Large volumes are reviewed on your schedule, against your criteria."
      ],
      [
        "Proof for every decision",
        "Each action is logged, ready for an audit."
      ]
    ],
    "more": [
      [
        "Destruction included",
        "Write and enforce rules for deleting data, not only for keeping it."
      ],
      [
        "More than 50 connectors",
        "One set of rules reaches the platforms your business uses."
      ],
      [
        "Made for regulated industries",
        "Helps you stay compliant and stand up to close review."
      ]
    ],
    "path": "/solutions/data-retention"
  },
  {
    "slug": "legal-hold",
    "name": "Legal hold",
    "look": "hold",
    "product": "4ig",
    "line": "Preserve critical data, right where it is.",
    "intro": "4iG® Legal Hold lets you create and manage litigation holds across your on-premises and cloud systems, so relevant information is preserved for legal and compliance needs.",
    "feats": [
      [
        "Preserve in place",
        "Hold data at its source instead of making another copy."
      ],
      [
        "Works across platforms",
        "Covers data on your premises and in the cloud."
      ],
      [
        "Notices you can track",
        "Tell the people involved and keep track of each notice."
      ],
      [
        "One workflow",
        "Create, search and manage every hold from the same screen."
      ]
    ],
    "more": [
      [
        "Search where data lives",
        "Uses the built-in search of Microsoft 365 and Google Workspace for quick answers."
      ],
      [
        "Or search deeper",
        "4iG’s own index adds OCR in many languages, personal data detection and analytics."
      ],
      [
        "One hold, many systems",
        "Create and manage holds across the connectors 4iG supports."
      ]
    ],
    "path": "/solutions/legal-hold"
  },
  {
    "slug": "ediscovery",
    "name": "eDiscovery",
    "look": "search",
    "side": "left",
    "product": "4ig",
    "line": "Fewer haystacks. Faster needles.",
    "intro": "The old problem was finding a needle in a haystack. Now there are too many haystacks. 4iG brings them down to one, and makes searching it faster and more precise.",
    "feats": [
      [
        "See everything at once",
        "Know where data is stored, who owns it and what it is about."
      ],
      [
        "Keep private data private",
        "Find and redact personal details inside the original files."
      ],
      [
        "Reach the facts sooner",
        "AI improves search speed and accuracy, which cuts time and cost."
      ],
      [
        "Easy to use",
        "Built so people without technical training can work with it."
      ]
    ],
    "more": [
      [
        "Watch it live",
        "Follow your data in real time, not only when a case begins."
      ],
      [
        "Health information too",
        "Finds personal and health information, then redacts or anonymizes it in bulk."
      ],
      [
        "Cloud or on your premises",
        "Works in both, so you choose where it runs."
      ]
    ],
    "flow": {
      "kind": "search",
      "title": "Four steps from haystack to evidence",
      "steps": [
        [
          "Connect your data",
          "Google Workspace, Microsoft 365, file shares and SharePoint, in the cloud or on your premises."
        ],
        [
          "Protect personal data",
          "Find sensitive information, report where it is and protect it when needed."
        ],
        [
          "Assess it early",
          "AI search gives you a first view and filters what matters to your case."
        ],
        [
          "Export for review",
          "Send it to a platform such as Relativity, or shape the export for your own."
        ]
      ]
    },
    "path": "/solutions/eDiscovery"
  },
  {
    "slug": "data-protection",
    "name": "Data requests (DSAR)",
    "full": "Data protection and DSAR",
    "look": "finger",
    "product": "4ig",
    "line": "Find one person across every system.",
    "intro": "When someone asks what you hold about them, the clock starts. 4iG finds their data across your systems, checks it and helps you answer safely.",
    "feats": [
      [
        "The whole request, automated",
        "From intake to retrieval to response, with far less manual work."
      ],
      [
        "One place for every request",
        "Handle all requests the same way, from a single screen."
      ],
      [
        "Built for privacy laws",
        "Supports work under GDPR, CCPA, HIPAA, LGPD, PIPEDA, POPIA, India’s DPDP Act and more."
      ],
      [
        "A clear record",
        "Detailed audit trails show what was done, and when."
      ]
    ],
    "more": [
      [
        "See it, or have it erased",
        "Covers the right to access data and the right to be forgotten."
      ],
      [
        "Works with your ticketing system",
        "Requests can arrive through the system you already use."
      ],
      [
        "Safe before you send",
        "AI finds and redacts sensitive details before the reply goes out."
      ],
      [
        "More laws covered",
        "Also CPRA, COPPA, Gramm-Leach-Bliley, Virginia’s CDPA, PDPA and Nevada SB220."
      ]
    ],
    "path": "/solutions/data-protection"
  },
  {
    "slug": "automated-redaction",
    "name": "Redaction",
    "full": "Automated redaction",
    "look": "glass",
    "product": "obscurepi",
    "line": "Hide the private parts. Keep the file.",
    "intro": "Personal data is everywhere, and nobody can find all of it by hand. AI spots it across your files, then redacts or anonymizes it in bulk.",
    "feats": [
      [
        "Works on the original file",
        "Redacts native file types without turning them into images first."
      ],
      [
        "Bulk, not one by one",
        "Apply the same rules across a whole collection."
      ],
      [
        "Structured or not",
        "Finds personal data in databases, documents and messages."
      ],
      [
        "Privacy by design",
        "Protection becomes part of your normal process."
      ]
    ],
    "more": [
      [
        "The part nobody sees",
        "Most teams cannot see all the personal data they hold. This finds it across the whole organization."
      ],
      [
        "Redact or anonymize",
        "Cover a detail, or replace it with a stand-in so people can keep working with the file."
      ],
      [
        "Bring your own list",
        "Import names, numbers or terms you already know you must protect."
      ]
    ],
    "flow": {
      "kind": "redact",
      "title": "Privacy by design, in five steps",
      "steps": [
        [
          "Choose a source",
          "Pick the documents, folders or systems you want to search."
        ],
        [
          "Say what is private",
          "Choose the kinds of personal data, or import your own list."
        ],
        [
          "Apply the rules",
          "The same rules run across every file, and each match lights up."
        ],
        [
          "Redact or anonymize",
          "Cover the details, or swap them for stand-ins. Try both:"
        ],
        [
          "Export the files",
          "Save them in the original format, as PDF or as TIFF."
        ]
      ]
    },
    "path": "/solutions/automated-redaction"
  },
  {
    "slug": "breach-response",
    "name": "Breach response",
    "look": "shatter",
    "side": "left",
    "product": "breachprofiler",
    "line": "Know who to notify, fast.",
    "intro": "After a breach, the hard question is whose data was in there. BreachProfiler reads the affected files, connects the details to real people and helps you build the notification list.",
    "feats": [
      [
        "Deploy it your way",
        "In the cloud, on your premises or a mix of both."
      ],
      [
        "Finds people, not just files",
        "Detects personal data and links it to the person it belongs to."
      ],
      [
        "Made for large reviews",
        "Scales up for big volumes and tight deadlines."
      ],
      [
        "A list you can use",
        "Create accurate notification lists quickly."
      ]
    ],
    "more": [
      [
        "Reads scanned pages",
        "OCR in more than 100 languages."
      ],
      [
        "Knows what personal data looks like",
        "More than 600 definitions, plus as many of your own as you need."
      ],
      [
        "Locked down",
        "Encryption and access controls protect the breached data."
      ],
      [
        "Works with Relativity",
        "Export and import directly, with load files, images and PDFs."
      ],
      [
        "Your choice of AI",
        "Use our private language model, or connect your own."
      ],
      [
        "No surprise charges",
        "All data is treated equally, however complex it is."
      ]
    ],
    "path": "/solutions/breach-response"
  },
  {
    "slug": "data-disposition",
    "name": "Disposition",
    "full": "Data disposition",
    "look": "dissolve",
    "product": "4ig",
    "line": "Let go of what you never needed.",
    "intro": "Data you do not need still costs money and still carries risk. 4iG finds the redundant, obsolete and trivial files, then clears them under your rules.",
    "feats": [
      [
        "Runs on your schedule",
        "Large volumes are checked automatically, as often as you choose."
      ],
      [
        "Your rules, your actions",
        "List, move, copy or delete files that match your criteria."
      ],
      [
        "Watches for personal data",
        "Moves exposed personal data on shared drives to a safe place."
      ],
      [
        "Reports people read",
        "Detailed reports go straight to the teams that need them."
      ]
    ],
    "more": [
      [
        "More than 50 connectors",
        "Including Microsoft 365, Google Workspace and Salesforce."
      ],
      [
        "Every action logged",
        "A full record of what was moved, copied or deleted, ready for an audit."
      ],
      [
        "Shared drives and cloud storage",
        "Both are watched for exposed personal data."
      ]
    ],
    "path": "/solutions/data-disposition"
  }
];
export const products: Record<string, Product> = {
  "4ig": {
    "name": "4iG®",
    "href": "4ig.html",
    "line": "The platform. Find, sort and act on data where it lives.",
    "path": "/products/4ig"
  },
  "breachprofiler": {
    "name": "BreachProfiler™",
    "href": "breachprofiler.html",
    "line": "After a breach, find out whose data was in there.",
    "path": "/products/breach-profiler"
  },
  "obscurepi": {
    "name": "ObscurePI®",
    "href": "obscurepi.html",
    "line": "Hide personal data inside the original file.",
    "path": "/products/obscure-pi"
  }
};
export const news: Article[] = [
  {
    "slug": "elie-francis-joins-as-ceo",
    "date": "24 March 2025",
    "title": "Elie Francis joins Infinnium as Chief Executive Officer",
    "brief": "A legal technology founder with more than 20 years of experience takes the lead.",
    "body": [
      "Infinnium has appointed Elie Francis as Chief Executive Officer. Francis brings more than 20 years of experience in legal technology and services, most notably as co-founder and CTO of Driven, Inc., and later as founder and CEO of One Discovery.",
      "The appointment follows a period of steady growth in the leadership team. In October 2024, Doug Kaminski joined as Chief Revenue Officer.",
      "“For too long, the legal ecosystem has been trying to solve Information Governance and Data Privacy problems using legacy eDiscovery tools that require the movement of data,” said Francis. “The Infinnium platform solves these and related workflows such as Data Breach Review and eDiscovery.”",
      "The 4iG platform is used by professionals in corporations, along with their outside counsel and service providers, to answer legal, compliance and privacy questions about their data. It connects to data and searches it at the source, rather than relying on copies."
    ],
    "path": "/resources/news-and-events/elie-francis-joins-as-ceo"
  },
  {
    "slug": "seed-investment",
    "date": "24 October 2023",
    "title": "Infinnium attracts major seed investment for AI in data privacy",
    "brief": "The Sahajanand Group backs the 4iG suite with a multimillion-dollar investment.",
    "body": [
      "Infinnium has received a multimillion-dollar seed investment from the Sahajanand Group, a technology group based in India that builds companies around emerging technologies.",
      "“We believe that Infinnium has the strategic vision and groundbreaking AI solutions to lead the coming transformation in information governance and data privacy,” said Bhargav Kotadia, managing director of the Sahajanand Group.",
      "The funding supports final development and the market launch of the 4iG suite, which gives organizations insight into both structured and unstructured data. ObscurePI, a key module of the suite, focuses on finding and managing personal information."
    ],
    "path": "/resources/news-and-events/seed-investment"
  },
  {
    "slug": "evolver-partnership",
    "date": "23 October 2023",
    "title": "Evolver Legal Services partners with Infinnium",
    "brief": "Evolver adds data identification and native redaction for law firms and legal departments.",
    "body": [
      "Evolver Legal Services, a division of technology firm Evolver, LLC, has announced a partnership with Infinnium. It strengthens Evolver’s services for finding, redacting and managing data from several sources at once, including Office 365, Exchange, file shares and SharePoint.",
      "“We are excited to partner with Infinnium due to their commitment to innovation and best practices, which are values shared at Evolver,” said Bruce Markowitz, Vice President of Evolver Legal Services.",
      "The partnership also includes a direct integration with Relativity. Using ObscurePI with Relativity, Evolver’s clients can redact native files on demand, without turning documents into images first."
    ],
    "path": "/resources/news-and-events/evolver-partnership"
  }
];
export const pageMeta: Record<string, PageMeta> = {
  "/products/4ig": {
    "title": "4iG by Infinnium: govern your data where it lives",
    "description": "4iG finds, classifies and acts on sensitive data across your systems, without moving it. Explore the platform and try live redaction.",
    "bodyClass": "four-ig",
    "scripts": [
      "extras",
      "redaction",
      "aggregate",
      "data",
      "demo",
      "matter",
      "scenes",
      "journey",
      "app-screens"
    ]
  },
  "/aboutUs": {
    "title": "About us | Infinnium",
    "description": "The people and ideas behind Infinnium.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/products/breach-profiler": {
    "title": "BreachProfiler: know who to notify after a breach",
    "description": "BreachProfiler finds the people behind breached files and helps you build an accurate notification list.",
    "bodyClass": "teal home",
    "scripts": [
      "extras",
      "modes",
      "demo-breach",
      "person",
      "breach",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/contactUs": {
    "title": "Contact | Infinnium",
    "description": "Book a demo or ask a question.",
    "bodyClass": "teal contact-page",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/": {
    "title": "Infinnium: know your data, govern it in place",
    "description": "Infinnium finds the sensitive, risky and forgotten data inside your business, and helps you act on it without moving it.",
    "bodyClass": "teal home",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/resources/news-and-events/elie-francis-joins-as-ceo": {
    "title": "Elie Francis joins Infinnium as Chief Executive Officer | Infinnium",
    "description": "A legal technology founder with more than 20 years of experience takes the lead.",
    "bodyClass": "teal article",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/resources/news-and-events/evolver-partnership": {
    "title": "Evolver Legal Services partners with Infinnium | Infinnium",
    "description": "Evolver adds data identification and native redaction for law firms and legal departments.",
    "bodyClass": "teal article",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/resources/news-and-events/seed-investment": {
    "title": "Infinnium attracts major seed investment for AI in data privacy | Infinnium",
    "description": "The Sahajanand Group backs the 4iG suite with a multimillion-dollar investment.",
    "bodyClass": "teal article",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/resources/news-and-events": {
    "title": "News and events | Infinnium",
    "description": "The latest from Infinnium.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/products/obscure-pi": {
    "title": "ObscurePI: hide personal data inside the original file",
    "description": "ObscurePI redacts, anonymizes, encrypts or deletes personal data in native files, in bulk.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "modes",
      "data",
      "demo-obscure",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/partner": {
    "title": "Become a partner | Infinnium",
    "description": "Bring Infinnium to your clients and grow together.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/solutions/automated-redaction": {
    "title": "Automated redaction | Infinnium",
    "description": "Hide the private parts. Keep the file. Personal data is everywhere, and nobody can find all of it by hand.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site",
      "flow"
    ]
  },
  "/solutions/breach-response": {
    "title": "Breach response | Infinnium",
    "description": "Know who to notify, fast. After a breach, the hard question is whose data was in there.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/solutions/data-disposition": {
    "title": "Data disposition | Infinnium",
    "description": "Let go of what you never needed. Data you do not need still costs money and still carries risk.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/solutions/data-mapping": {
    "title": "Data mapping | Infinnium",
    "description": "See where your data lives. You cannot protect what you cannot see.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/solutions/data-protection": {
    "title": "Data protection and DSAR | Infinnium",
    "description": "Find one person across every system. When someone asks what you hold about them, the clock starts.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/solutions/data-retention": {
    "title": "Data retention | Infinnium",
    "description": "Keep it as long as the law says. No longer. Every country and industry has its own rules on how long to keep data.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/solutions/eDiscovery": {
    "title": "eDiscovery | Infinnium",
    "description": "Fewer haystacks. Faster needles. The old problem was finding a needle in a haystack.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site",
      "flow"
    ]
  },
  "/solutions/legal-hold": {
    "title": "Legal hold | Infinnium",
    "description": "Preserve critical data, right where it is. 4iG® Legal Hold lets you create and manage litigation holds across your on-premises and cloud systems, so relevant information is preserved for legal and compliance needs..",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/solutions/unified-archival": {
    "title": "Unified archival | Infinnium",
    "description": "Keep it safe. Find it fast. Old data still matters, until you cannot find it.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  },
  "/solutions/unified-information-governance": {
    "title": "Unified information governance | Infinnium",
    "description": "One place to govern everything. Information governance is business strategy.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site",
      "flow"
    ]
  },
  "/solutions": {
    "title": "Solutions: ten ways to take control | Infinnium",
    "description": "Ten solutions for governing data in place, from mapping to disposition.",
    "bodyClass": "teal",
    "scripts": [
      "extras",
      "matter",
      "worlds",
      "scenes",
      "site"
    ]
  }
};
export const dayLooks: string[] = [
  "glass",
  "sand",
  "finger",
  "dissolve"
];
