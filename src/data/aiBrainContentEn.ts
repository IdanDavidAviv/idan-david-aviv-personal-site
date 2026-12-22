/**
 * English Single Source of Truth (SSOT) for Business AI Brain (/ai-brain)
 * Mirrors src/data/aiBrainContent.ts 1:1.
 * Automatically compiled into public/ai-brain-en.md during `npm run build`.
 */
export const aiBrainContentEn = {
  meta: {
    title: 'Business AI Brain — Grounded AI Architecture & Agents | Idan David-Aviv',
    description:
      'A sovereign Business AI Brain architecture connecting your company knowledge, procedures, and core systems to AI agents grounded in real business data—under full human control.',
    keywords:
      'Business AI Brain, enterprise AI architecture, autonomous AI agents, grounded AI, CRM AI integration, ERP AI integration, zero hallucination AI, data sovereignty, human-in-the-loop AI',
  },

  hero: {
    title: 'A Custom AI Brain for Your Business',
    subtitle: 'Business AI Brain',
    lead: 'Connect the knowledge, procedures, and systems your business already runs into an AI layer that understands context, analyzes real data, and prepares actions—always under your control and approval.',
    chatHook: {
      preTitle: 'Want to see an example?',
      title: 'Here is a chat with an AI agent powered by a Business Brain',
      processTag: 'Understands context → Cross-references data → Prepares action & awaits approval',
    },
    scenarios: [
      {
        id: 'status',
        name: 'Operational Snapshot',
        userQuery:
          'Give me a status snapshot on last week’s leads and highlight anything that needs my attention.',
        systemActions: [
          'Scanning 12 leads in CRM',
          'Cross-referencing service playbook & 2026 pricing',
        ],
        summary:
          'Weekly snapshot (12 leads total): 9 leads were handled and booked for an initial discovery call. 3 leads are waiting for your approval (Alpha Corp: $4,000 proposal, Dr. Levy: delivery timeline, TechSolutions: Net+60 payment exception).',
        nextStepTitle: 'Suggested next steps:',
        nextStepQuestion:
          'Would you like me to draft tailored replies for each client and update the CRM?',
      },
      {
        id: 'meeting',
        name: 'Meeting Prep',
        userQuery:
          'I have a call with a key client in an hour. Remind me of our last summary, our exception policy, and what we should propose today.',
        systemActions: [
          'Pulling meeting summary from Drive',
          'Reading engagement & exception policy',
          'Syncing Google Calendar',
        ],
        summary:
          'Briefing for 14:00 call (Nexus / Roy): Previous summary (Sep 12) agreed on a sales-team pilot with ERP integration. Exception policy: no deviation past Net+30 without executive approval; pilot discount capped at 10%. Today’s value proposition: direct ERP integration via existing API with zero custom dev fee.',
        nextStepTitle: 'Suggested next steps:',
        nextStepQuestion:
          'Should I generate a mobile executive brief and sync these key points to the client’s CRM card before the call?',
      },
    ],
    supportedAgents: ['ChatGPT / OpenAI', 'Google Gemini', 'Claude & Claude Code', 'xAI Grok'],
    cta: 'Let’s map your Business AI Brain',
    whatsappCta: 'Or message me on WhatsApp',
  },

  contrast: {
    title: 'We already use AI — why add a Brain?',
    lead: 'Because a generic language model sounds smart, yet without direct connection to your business systems it guesses answers that do not match reality. Here is what changes when the agent is anchored in your real data:',
    pairs: [
      {
        id: 'accuracy',
        category: 'Data Reliability',
        before: {
          title: 'Generic AI invents facts',
          subtitle: 'especially in longer conversations',
          description:
            'Public models give broad answers and sometimes guess facts because they are disconnected from your actual business reality. You cannot rely on them in real workflows without double-checking every detail.',
        },
        after: {
          title: 'Grounded in memory & real data',
          subtitle: 'with transparent analysis of retrieved facts',
          description:
            'Deep mapping of your business DNA anchored directly in your approved systems and procedures. The agent operates strictly from defined sources and cites every data point transparently.',
        },
      },
      {
        id: 'operations',
        category: 'Daily Operations',
        before: {
          title: 'Hunting files across systems',
          subtitle: 'burns hours every single week',
          description:
            'Valuable hours lost every week searching Drive folders, jumping between spreadsheets, copying data manually, and repeating the same context over and over again.',
        },
        after: {
          title: 'The agent knows where things live',
          subtitle: 'and retrieves them immediately',
          description:
            'Ask your business brain in plain language and get the exact answer right away—alongside practical next steps the agent prepares for you (drafts, field updates, and tasks).',
        },
      },
      {
        id: 'control',
        category: 'Control & Visibility',
        before: {
          title: 'Keeping control of the business',
          subtitle: 'drains time, energy & focus',
          description:
            'Maintaining a real picture of what is happening requires constant chasing: pinging team members, checking several tools in parallel, and manually cross-referencing numbers.',
        },
        after: {
          title: 'Full overview in seconds',
          subtitle: 'without waiting on anyone',
          description:
            'Set up the connections and rules once, and get an accurate, consolidated snapshot straight inside your chat window. Visibility becomes a 3-second habit so your focus stays on growth.',
        },
      },
    ],
  },

  bento: {
    headline: {
      line1: 'So what is it',
      line2: 'in practice?',
    },
    subtitle: {
      line1: 'Just three layers: business memory, connections to your existing tools,',
      line2: 'and clear governance rules for full control.',
    },
    sublineHighlight: {
      line1: 'No need to replace your existing systems.',
      line2: 'We build an AI layer right on top of what already works.',
    },
    cards: [
      {
        id: 'memory',
        title: 'Business Memory',
        subtitle: 'A structured memory system holding your company DNA—and evolving with it',
        badge: 'Memory',
        description:
          'In a focused scoping process, we map your workflows, services, policies, and tools into a central memory that deeply understands your business. Instead of starting from scratch every chat, the agent works from full context—and remembers every step so you can learn, refine, and scale cleanly.',
        items: [
          { title: 'Full Business Context', desc: 'Clear definition of services, audiences, and core operations.' },
          { title: 'Standards & Playbooks', desc: 'Defined procedures that keep every response accurate and aligned.' },
          { title: 'Living & Flexible Updates', desc: 'A system that grows and updates smoothly alongside your business.' },
          { title: 'Versioned Step Memory', desc: 'Full change history so you can operate with confidence and roll back anytime.' },
        ],
      },
      {
        id: 'pipelines',
        title: 'Systems & Data Sources',
        subtitle: 'Direct connection to your data with zero habit change',
        badge: 'Integrations',
        description:
          'Instead of downloading files, copying rows, and pasting them into a chat window, we connect the AI brain directly to where your data already lives—Drive, spreadsheets, CRM, and internal docs—so the agent can retrieve, cross-reference, and prepare updates cleanly.',
        items: [
          { title: 'Docs & Policies (Drive)', desc: 'Instant reading of live files and SOPs.' },
          { title: 'Client Management (CRM)', desc: 'Cross-referencing leads, history, and follow-ups.' },
          { title: 'Sheets & Excel', desc: 'Direct lookup across operational spreadsheets.' },
          { title: 'Email & Comms', desc: 'Drafting context-aware messages and summaries.' },
        ],
        highlights: [
          { title: 'Instant retrieval:', desc: 'Reads up-to-date facts directly from the source.' },
          { title: 'Cross-referencing:', desc: 'Combines context across multiple systems in parallel.' },
          { title: 'Approval-only updates:', desc: 'Prepares actions that wait for your explicit sign-off.' },
        ],
      },
      {
        id: 'governance',
        title: 'Agent Directives & Control',
        subtitle: 'An agent that analyzes data, proposes clear actions, and waits for your approval',
        badge: 'Governance',
        description:
          'The difference between a generic chatbot and a real business brain is thinking one step ahead. We define clear rules tailored to your business: how to analyze data, how to draft outputs, and what next steps to recommend—always waiting for your confirmation before executing.',
        analysisTitle: 'Analysis & Initiative Engine',
        analysisSubtitle: 'Thinks one step ahead and prepares ready-to-run proposals',
        analysisItems: [
          { title: 'Cross-Reference & Analysis', desc: 'Checks real business data against your playbooks for the full picture.' },
          { title: 'Summary & Action Proposals', desc: 'Presents a crisp takeaway paired with recommended next steps.' },
          { title: 'Ready-to-Use Drafts', desc: 'Prepares the summary, task, or system update ahead of time.' },
        ],
        governanceTitle: 'Control & Approval Gate',
        governanceSubtitle: 'Zero rogue actions—execution happens only with human approval in chat',
        governanceItems: [
          { title: 'Full Control in Your Hands', desc: 'Every system update or external message requires your sign-off.' },
          { title: 'Full Source Transparency', desc: 'The agent shows the exact records and rules behind every answer.' },
          { title: 'One-Word Approval in Chat', desc: 'Reply "approved" right in the conversation—and it executes immediately.' },
        ],
      },
    ],
  },

  stepper: {
    title: 'How do we build it?',
    subtitle: 'Three simple steps',
    closingLine1: 'And you gain a Business Brain',
    closingLine2: 'that works for you and grows with your company',
    stations: [
      {
        number: '01',
        tag: 'Discovery',
        title: 'Understand what you need',
        description:
          'In a focused conversation we map your workflows and data sources, and verify whether—and where—an AI brain will create real operational impact.',
      },
      {
        number: '02',
        tag: 'Zero Disruption',
        title: 'Connect your systems',
        description:
          'While your business runs normally, I build the brain layer and connect it securely to your existing tools and knowledge sources.',
      },
      {
        number: '03',
        tag: 'Go Live',
        title: 'Launch & expand gradually',
        description:
          'We start with one high-impact workflow, measure the time and manual effort saved, and expand into additional processes at your own pace.',
      },
    ],
  },

  realityCheck: {
    title: 'Built for operationally complex businesses',
    highlight: 'with zero technical background needed to start',
    subtitle: 'The system wraps around your existing infrastructure and turns daily overload into a quiet competitive edge.',
    points: [
      {
        title: 'Zero prep required',
        description:
          'We connect directly to the Drive folders, CRM, and docs you already use today. No need to reorganize or export files ahead of time.',
      },
      {
        title: 'Plain language, eye to eye',
        description:
          'You bring your deep knowledge of the business; I handle the architecture and setup. You talk to the agent in normal chat with full control.',
      },
      {
        title: 'Ongoing engineering backing',
        description:
          'One reliable engineering partner maintaining the system, onboarding new workflows, and keeping everything accurate as your business grows.',
      },
    ],
  },

  conversion: {
    title: 'Want to see how this works in your business?',
    leadLine1: 'In a short call we’ll map your business at a high level and identify the first workflow where AI delivers immediate relief—',
    leadLine2: 'as the starting point for a business brain that grows with you, creates deep impact, and frees up time for strategy and growth.',
    cta: 'Let’s map your Business AI Brain',
    whatsappCta: 'Or message me on WhatsApp',
    trust1: 'Free 30-min Zoom call',
    trust2: '100% confidentiality',
    calendlyUrl: 'https://calendly.com/idandavidaviv',
    whatsappUrl: 'https://wa.me/972542475705',
    whatsappPhone: '+972-54-247-5705',
  },

  floatingCta: {
    label: 'Map your Business AI Brain',
    whatsappAria: 'Message on WhatsApp',
  },
}
