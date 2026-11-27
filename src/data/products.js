import {
  Activity,
  Bot,
  Boxes,
  ScanEye,
} from 'lucide-react'

export const products = [
  {
    slug: 'ai-bot',
    number: '01',
    name: 'AI-Bot',
    eyebrow: 'SECURE CONVERSATION',
    short: 'An assistant with a security instinct.',
    description:
      'Thoughtful AI interactions, protected at every turn. Give your team a capable assistant with a security layer that never clocks out.',
    accent: 'blue',
    icon: Bot,
    metric: 'Always-on',
    metricLabel: 'interaction protection',
    features: [
      ['Context-aware protection', 'Separate trusted instructions from untrusted input.'],
      ['Clear security decisions', 'Review, sanitize, or stop risky requests before they move.'],
      ['A complete audit trail', 'Understand what happened and why, without the guesswork.'],
    ],
    journey: [
      { kicker: '01 / RECEIVE', title: 'Every request starts with context.', copy: 'Bring the user’s message into view before it reaches an assistant.', signal: 'REQUEST RECEIVED' },
      { kicker: '02 / REVIEW', title: 'Look closer before you respond.', copy: 'Consider trust, sensitive information, and what the interaction is asking to do.', signal: 'CONTEXT REVIEWED' },
      { kicker: '03 / RESPOND', title: 'Keep people in control.', copy: 'Move forward with a clearer decision and a traceable interaction.', signal: 'DECISION RECORDED' },
    ],
    flow: [
      ['Receive', 'A request arrives from the product or team experience.'],
      ['Review', 'Context and potential risk signals are considered together.'],
      ['Respond', 'A clear next step keeps the person in the loop.'],
    ],
  },
  {
    slug: 'create-custom-ai',
    number: '02',
    name: 'Create Custom-AI',
    eyebrow: 'YOUR KNOWLEDGE, YOUR RULES',
    short: 'Build an AI that knows your business.',
    description:
      'Shape an assistant around your knowledge and instructions. A calmer way to bring useful company context into every answer.',
    accent: 'violet',
    icon: Boxes,
    metric: 'Your own',
    metricLabel: 'knowledge workspace',
    features: [
      ['Bring your knowledge', 'Imagine a home for the documents and answers your team relies on.'],
      ['Define the behavior', 'Set custom instructions for an assistant that sounds like you.'],
      ['Keep context contained', 'Designed around isolated workspaces and trusted sources.'],
    ],
    journey: [
      { kicker: '01 / GATHER', title: 'Start with what your team knows.', copy: 'Bring useful company knowledge together in a workspace built for your assistant.', signal: 'KNOWLEDGE ORGANIZED' },
      { kicker: '02 / SHAPE', title: 'Give your assistant a point of view.', copy: 'Define useful instructions, trusted context, and the behavior you expect.', signal: 'BEHAVIOR DEFINED' },
      { kicker: '03 / GUIDE', title: 'Make every answer feel grounded.', copy: 'Bring the right context into each interaction while keeping workspace boundaries clear.', signal: 'WORKSPACE READY' },
    ],
    flow: [
      ['Connect knowledge', 'Bring relevant company sources into one considered workspace.'],
      ['Set instructions', 'Shape how your assistant should respond and what it should prioritize.'],
      ['Explore answers', 'Preview how context can support a more useful conversation.'],
    ],
  },
  {
    slug: 'product-ai',
    number: '03',
    name: 'Product-AI',
    eyebrow: 'PRODUCT INTELLIGENCE',
    short: 'Make every product detail useful.',
    description:
      'Turn product information into clear, grounded assistance. Help people find the right details without digging through a maze.',
    accent: 'cyan',
    icon: Activity,
    metric: 'One clear',
    metricLabel: 'product knowledge layer',
    features: [
      ['Answers with context', 'Bring product details and supporting knowledge closer together.'],
      ['Designed for discovery', 'A helpful experience that makes complex information feel simple.'],
      ['Security in the loop', 'Keep safe, considered interactions at the center of the experience.'],
    ],
    journey: [
      { kicker: '01 / DISCOVER', title: 'Start with a better question.', copy: 'Give people a natural way to explore the details that make a product useful.', signal: 'QUESTION UNDERSTOOD' },
      { kicker: '02 / CONNECT', title: 'Bring the right details closer.', copy: 'Connect the conversation to relevant product knowledge and supporting information.', signal: 'DETAILS CONNECTED' },
      { kicker: '03 / CLARIFY', title: 'Turn product knowledge into clarity.', copy: 'Guide people toward an answer that helps them choose with confidence.', signal: 'ANSWER GROUNDED' },
    ],
    flow: [
      ['Ask', 'A person describes what they are looking for in their own words.'],
      ['Explore', 'Relevant product information is brought into the conversation.'],
      ['Understand', 'Clear details help the person decide what is right for them.'],
    ],
  },
  {
    slug: 'theft-detection',
    number: '04',
    name: 'Theft-Detection',
    eyebrow: 'THREAT VISIBILITY',
    short: 'See suspicious activity sooner.',
    description:
      'A focused view of unusual behavior, sensitive data risks, and security events — designed to make the important things easier to spot.',
    accent: 'orange',
    icon: ScanEye,
    metric: 'At a glance',
    metricLabel: 'risk visibility',
    features: [
      ['Spot risk signals', 'Bring suspicious interactions and possible data exposure into view.'],
      ['Understand the why', 'Make decisions easier to follow with clear event context.'],
      ['Stay in control', 'A monitoring concept designed to keep people in the loop.'],
    ],
    journey: [
      { kicker: '01 / OBSERVE', title: 'Notice the signals worth a second look.', copy: 'Bring unusual activity and possible exposure into one focused view.', signal: 'SIGNAL OBSERVED' },
      { kicker: '02 / INVESTIGATE', title: 'Put an event in context.', copy: 'Review what happened, when it happened, and the information around it.', signal: 'EVENT IN CONTEXT' },
      { kicker: '03 / RESPOND', title: 'Give the next decision a clearer path.', copy: 'Surface the details people need to decide what action should follow.', signal: 'REVIEW COMPLETE' },
    ],
    flow: [
      ['Observe', 'Bring sample security signals into a focused overview.'],
      ['Investigate', 'Use event context to understand why an activity stands out.'],
      ['Respond', 'Keep the right information close to the people making decisions.'],
    ],
  },
]

export const storyBeats = [
  {
    kicker: '01 / THE OPENING',
    title: 'AI moves fast.',
    copy: 'Your security should move with it.',
    scene: 'A new signal enters the frame. PromptFence is already there.',
  },
  {
    kicker: '02 / THE SIGNAL',
    title: 'Not every instruction',
    copy: 'deserves to be trusted.',
    scene: 'Separate the useful from the unexpected — before it becomes action.',
  },
  {
    kicker: '03 / THE SHIELD',
    title: 'A thoughtful layer',
    copy: 'between ideas and impact.',
    scene: 'Assess context. Make risk visible. Keep people in control.',
  },
  {
    kicker: '04 / THE HANDOFF',
    title: 'More room to build.',
    copy: 'With confidence built in.',
    scene: 'Four focused ways to give your AI a more considered foundation.',
  },
]
