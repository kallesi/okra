import { tactics } from "./tactics.ts";
export type Reply = { text: string; credit: boolean; note?: string };
export type Round = {
  scene: string;
  prompt: string;
  kind: "speech" | "action" | "event";
  replies: Reply[];
  tip?: string;
};
type Lesson = [string, string, string, Round, Round];
export const levels = [
  "Stay grounded",
  "Speak directly",
  "Lead with care",
  "Spot manipulation",
  "Conversation traps",
  "Control tactics",
];
export const lessons: Lesson[] = [
  [
    "Taking a pause",
    "Give yourself time to think.",
    "Pause. Say when you’ll come back, then follow through.",
    {
      scene: "You’re unsure you can afford a trip.",
      prompt: "Can I book it now?",
      kind: "speech",
      replies: [
        {
          text: "Give me ten minutes to check.",
          credit: true,
          note: "A deadline gives you room to think.",
        },
        {
          text: "Book it. We’ll manage.",
          credit: false,
          note: "Check the cost before committing.",
        },
        {
          text: "Can we talk another time?",
          credit: false,
          note: "Say when you’ll revisit it.",
        },
        {
          text: "Let’s check the total together first.",
          credit: true,
          note: "Checking together buys time.",
        },
      ],
    },
    {
      scene: "The trip would leave you short on rent.",
      prompt: "So, should we book?",
      kind: "speech",
      replies: [
        {
          text: "Too pricey. How about somewhere closer?",
          credit: true,
          note: "You offered an affordable alternative.",
        },
        {
          text: "Let’s skip vacations this year.",
          credit: false,
          note: "One deal doesn’t rule out every trip.",
        },
        {
          text: "I’m torn. What do you think?",
          credit: false,
          note: "Share what you know about rent.",
        },
        {
          text: "Let’s pass. Rent comes first.",
          credit: true,
          note: "You protected rent without giving up on travel.",
        },
      ],
    },
  ],
  [
    "Fogging",
    "Acknowledge what’s true in a criticism.",
    "Own the fair point. Let the insult pass.",
    {
      scene: "You forgot the groceries. The store is open.",
      prompt: "I can never count on you.",
      kind: "speech",
      replies: [
        {
          text: "I forgot. I’ll go back now.",
          credit: true,
          note: "You acknowledged the mistake and offered to fix it.",
        },
        {
          text: "I know. I’m hopeless.",
          credit: false,
          note: "One mistake doesn’t define you.",
        },
        {
          text: "I remembered three times last week.",
          credit: false,
          note: "Counting past errands won’t fix dinner.",
        },
        {
          text: "I forgot. What do we still need?",
          credit: true,
          note: "You focused on tonight’s groceries.",
        },
      ],
    },
    {
      scene: "You’re heading back out.",
      prompt: "Why must I always remind you?",
      kind: "speech",
      replies: [
        {
          text: "I’ll set a reminder next time.",
          credit: true,
          note: "You took responsibility for remembering.",
        },
        {
          text: "When did you last remind me?",
          credit: false,
          note: "Debating “always” prolongs the argument.",
        },
        {
          text: "Just text me before I leave work.",
          credit: false,
          note: "That makes reminders their job.",
        },
        {
          text: "You shouldn’t have had to ask today.",
          credit: true,
          note: "You owned today’s mistake without accepting “always.”",
        },
      ],
    },
  ],
  [
    "Frame control",
    "Spot a false choice.",
    "When plans become a test of love, bring the conversation back to the plans.",
    {
      scene: "You’ve had plans with Sam for weeks.",
      prompt: "If you loved me, you’d cancel.",
      kind: "speech",
      replies: [
        {
          text: "I love you. I’m still seeing Sam.",
          credit: true,
          note: "You offered reassurance and kept your promise.",
        },
        {
          text: "I’ll cancel to prove I care.",
          credit: false,
          note: "You’re canceling to prove your love.",
        },
        {
          text: "If you cared, you wouldn’t ask.",
          credit: false,
          note: "Turning the test around keeps it going.",
        },
        {
          text: "I miss you too. Let’s plan another night.",
          credit: true,
          note: "You made room for both relationships.",
        },
      ],
    },
    {
      scene: "You’re free Sunday.",
      prompt: "So your friends matter more?",
      kind: "speech",
      replies: [
        {
          text: "It’s one evening. How about Sunday together?",
          credit: true,
          note: "You offered time together without ranking anyone.",
        },
        {
          text: "You come first. I’ll stay.",
          credit: false,
          note: "You don’t have to choose sides.",
        },
        {
          text: "How many nights have we spent together?",
          credit: false,
          note: "Counting evenings keeps the comparison going.",
        },
        {
          text: "I won’t rank people. Free Sunday?",
          credit: true,
          note: "You declined the comparison and offered Sunday.",
        },
      ],
    },
  ],
  [
    "Broken record",
    "Stick to your answer when someone asks again.",
    "Repeat your answer calmly. If you feel threatened, prioritize safety.",
    {
      scene: "You’ve said you’re leaving at ten for an early shift.",
      prompt: "One more hour?",
      kind: "speech",
      replies: [
        {
          text: "I’m leaving at ten. I need sleep.",
          credit: true,
          note: "You kept your plan clear.",
        },
        {
          text: "Maybe. Let’s see who’s here.",
          credit: false,
          note: "“Maybe” invites another round.",
        },
        {
          text: "Only until the next song ends.",
          credit: false,
          note: "Your early shift hasn’t changed.",
        },
        {
          text: "I’m having fun. Still leaving at ten.",
          credit: true,
          note: "You can enjoy yourself and still leave.",
        },
      ],
    },
    {
      scene: "It’s ten. Your coat’s on.",
      prompt: "Everyone wants you to stay.",
      kind: "speech",
      replies: [
        {
          text: "I’m glad I came. I’m heading out.",
          credit: true,
          note: "You followed through kindly.",
        },
        {
          text: "Who said that?",
          credit: false,
          note: "Your departure doesn’t need a vote.",
        },
        {
          text: "Fifteen more minutes, then.",
          credit: false,
          note: "Only stay longer if you want to.",
        },
        {
          text: "I’m leaving now. Want a ride?",
          credit: true,
          note: "You offered a ride without changing your plans.",
        },
      ],
    },
  ],
  [
    "A clear no",
    "Turn down a request without making excuses.",
    "Say no plainly. Offer only the help you want to give.",
    {
      scene: "You need your only morning off to rest.",
      prompt: "I said you’d drive my folks at seven.",
      kind: "speech",
      replies: [
        {
          text: "I can’t. Please ask me next time.",
          credit: true,
          note: "You declined and asked to be consulted.",
        },
        {
          text: "Okay, but you owe me.",
          credit: false,
          note: "You’re still giving up your rest.",
        },
        {
          text: "I’ll see how I feel tomorrow.",
          credit: false,
          note: "They need time to find another ride.",
        },
        {
          text: "No, I need rest. Please tell them tonight.",
          credit: true,
          note: "You declined while there’s time to plan.",
        },
      ],
    },
    {
      scene: "You can share a taxi number, nothing more.",
      prompt: "How will they get here?",
      kind: "speech",
      replies: [
        {
          text: "I’ll send the number. Can you book?",
          credit: true,
          note: "You offered the number without taking over.",
        },
        {
          text: "I’ll book a cab. What time?",
          credit: false,
          note: "You’ve taken on the booking.",
        },
        {
          text: "I’ll find another driver.",
          credit: false,
          note: "You’re still organizing the ride.",
        },
        {
          text: "Please arrange it with them tonight.",
          credit: true,
          note: "You left the arrangements with them.",
        },
      ],
    },
  ],
  [
    "Hidden bargains",
    "Ask for what you hoped they’d notice.",
    "If you want something in return, ask. Don’t leave them guessing.",
    {
      scene: "You cooked all week hoping for a date night.",
      prompt: "You seem annoyed. What’s wrong?",
      kind: "speech",
      replies: [
        {
          text: "I’d love you to plan a date.",
          credit: true,
          note: "Now they know you want a date.",
        },
        {
          text: "I cooked all week. Didn’t you notice?",
          credit: false,
          note: "They still don’t know what you want.",
        },
        {
          text: "Nothing. Let’s order in.",
          credit: false,
          note: "Ordering in won’t communicate your wish.",
        },
      ],
    },
    {
      scene: "Your partner looks surprised.",
      prompt: "I didn’t realize dinner came with strings.",
      kind: "speech",
      replies: [
        {
          text: "It didn’t. I should’ve asked directly.",
          credit: true,
          note: "You owned the assumption.",
        },
        {
          text: "I thought it was obvious.",
          credit: false,
          note: "What’s obvious to you may surprise them.",
        },
        {
          text: "Forget I asked.",
          credit: false,
          note: "You can still ask for a date.",
        },
      ],
    },
  ],
  [
    "Name your preference",
    "Say what you’d actually like.",
    "Say what you’d choose before looking for a compromise.",
    {
      scene: "You want a quiet birthday.",
      prompt: "Let’s invite everyone!",
      kind: "speech",
      replies: [
        {
          text: "I’d prefer dinner for two.",
          credit: true,
          note: "You described the birthday you want.",
        },
        {
          text: "Whatever makes you happy.",
          credit: false,
          note: "That hides your real preference.",
        },
        {
          text: "You know I hate parties.",
          credit: false,
          note: "Say what you’d enjoy instead.",
        },
      ],
    },
    {
      scene: "You’d enjoy seeing friends next week.",
      prompt: "People want to celebrate with you.",
      kind: "speech",
      replies: [
        {
          text: "How about next week instead?",
          credit: true,
          note: "You found time for both plans.",
        },
        {
          text: "Fine. Invite them Friday.",
          credit: false,
          note: "Only agree if you’ve changed your mind.",
        },
        {
          text: "Say I’ve got other plans.",
          credit: false,
          note: "A preference needs no cover story.",
        },
      ],
    },
  ],
  [
    "Ask for specifics",
    "Ask what happened.",
    "Ask for one example. Listen for something you can change.",
    {
      scene: "Your partner seems hurt after dinner.",
      prompt: "You seemed distant.",
      kind: "speech",
      replies: [
        {
          text: "When did you feel that way?",
          credit: true,
          note: "You invited a specific example.",
        },
        {
          text: "I was right there.",
          credit: false,
          note: "Being there doesn’t guarantee attention.",
        },
        {
          text: "That’s just how I am.",
          credit: false,
          note: "You’re ending the conversation before understanding it.",
        },
      ],
    },
    {
      scene: "You remember checking messages.",
      prompt: "You checked your phone while I talked.",
      kind: "speech",
      replies: [
        {
          text: "Sorry. I’ll put it away. Go on.",
          credit: true,
          note: "You acknowledged the interruption and reconnected.",
        },
        {
          text: "Only for a minute.",
          credit: false,
          note: "Even a glance can break the conversation.",
        },
        {
          text: "You do that too.",
          credit: false,
          note: "Their habits are a separate issue.",
        },
      ],
    },
  ],
  [
    "Protect your privacy",
    "Choose what you share.",
    "You can keep messages private. If you suspect monitoring, seek help from a safer device before changing settings.",
    {
      scene: "You feel safe declining a request for your passcode.",
      prompt: "Why can’t I read your messages?",
      kind: "speech",
      replies: [
        {
          text: "They’re private. What’s worrying you?",
          credit: true,
          note: "You kept your privacy and invited conversation.",
        },
        {
          text: "Show me yours first.",
          credit: false,
          note: "Trading access can lead to mutual monitoring.",
        },
        {
          text: "Fine. Just this once.",
          credit: false,
          note: "Sharing under pressure may not ease suspicion.",
        },
      ],
    },
    {
      scene: "You’re starting to feel scared.",
      prompt: "Give me the code or you’ll regret it.",
      kind: "action",
      replies: [
        {
          text: "Stay safe. Reach help when possible.",
          credit: true,
          note: "Do what keeps you safe, even if that means complying for now.",
        },
        {
          text: "Keep arguing until they agree.",
          credit: false,
          note: "Arguing can increase danger.",
        },
        {
          text: "Threaten to expose them.",
          credit: false,
          note: "A counterthreat may increase risk.",
        },
      ],
    },
  ],
  [
    "Own your part",
    "Apologize for what you did.",
    "Apologize for your actions. You aren’t responsible for someone else’s insults.",
    {
      scene: "You were late. Your partner called you names.",
      prompt: "You made me yell.",
      kind: "speech",
      replies: [
        {
          text: "Sorry I was late. The insults hurt.",
          credit: true,
          note: "You owned the delay and named the hurt.",
        },
        {
          text: "It’s all my fault.",
          credit: false,
          note: "Their insults aren’t your fault.",
        },
        {
          text: "I did nothing wrong.",
          credit: false,
          note: "You can still apologize for being late.",
        },
      ],
    },
    {
      scene: "You want a plan for next time.",
      prompt: "So what now?",
      kind: "speech",
      replies: [
        {
          text: "I’ll text if delayed and pause if insulted.",
          credit: true,
          note: "Both steps are yours to take.",
        },
        {
          text: "Promise you won’t get upset.",
          credit: false,
          note: "You can’t control someone else’s feelings.",
        },
        {
          text: "I’ll never be late again.",
          credit: false,
          note: "Promise something you can realistically do.",
        },
      ],
    },
  ],
  [
    "Choose the moment",
    "Find a time when you can both listen.",
    "Find a private moment when you both have time to listen.",
    {
      scene: "You’re leaving for work, worried about money.",
      prompt: "Something on your mind?",
      kind: "speech",
      replies: [
        {
          text: "Our budget. Can we talk after dinner?",
          credit: true,
          note: "You gave the conversation a time.",
        },
        {
          text: "Let’s stop spending until payday. Deal?",
          credit: false,
          note: "Rushing leaves little room for input.",
        },
        {
          text: "I’ll bring it up sometime.",
          credit: false,
          note: "Suggest a specific time to return.",
        },
      ],
    },
    {
      scene: "Dinner ends late.",
      prompt: "I’m exhausted. Tomorrow?",
      kind: "speech",
      replies: [
        {
          text: "Sure. Does nine work?",
          credit: true,
          note: "You allowed for rest and set a time.",
        },
        {
          text: "It’s only twenty minutes. Let’s talk now.",
          credit: false,
          note: "Even twenty minutes can feel exhausting.",
        },
        {
          text: "I’ll handle the money myself.",
          credit: false,
          note: "Shared decisions need both voices.",
        },
      ],
    },
  ],
  [
    "Say less",
    "Keep one issue in focus.",
    "Ask for one thing. Give them time to answer.",
    {
      scene: "Your Tuesday shift starts earlier. The kids need breakfast.",
      prompt: "What do you need from me?",
      kind: "speech",
      replies: [
        {
          text: "Could you handle breakfast on Tuesdays?",
          credit: true,
          note: "You named the task and the day.",
        },
        {
          text: "Where do I begin?",
          credit: false,
          note: "Start with the immediate need.",
        },
        {
          text: "Take more initiative in the mornings.",
          credit: false,
          note: "“More initiative” leaves them guessing.",
        },
      ],
    },
    {
      scene: "Your partner pauses.",
      prompt: "Let me think.",
      kind: "action",
      replies: [
        {
          text: "Give them a moment.",
          credit: true,
          note: "They asked for time. Give it to them.",
        },
        {
          text: "Explain your schedule again.",
          credit: false,
          note: "More reasons can feel like pressure.",
        },
        {
          text: "Take the request back.",
          credit: false,
          note: "A pause doesn’t mean rejection.",
        },
      ],
    },
  ],
  [
    "Take initiative",
    "Offer a plan with room for input.",
    "Suggest a plan, offer to help and leave room for changes.",
    {
      scene: "You’d like more evenings together.",
      prompt: "I wish we went out more.",
      kind: "speech",
      replies: [
        {
          text: "Tacos Friday? I’ll call the sitter.",
          credit: true,
          note: "You offered a date and childcare.",
        },
        {
          text: "Tell me what to do.",
          credit: false,
          note: "They still have to plan everything.",
        },
        {
          text: "I booked the weekend. Move your plans?",
          credit: false,
          note: "Check before asking someone to cancel plans.",
        },
      ],
    },
    {
      scene: "Friday won’t work.",
      prompt: "I’ve got a work dinner then.",
      kind: "speech",
      replies: [
        {
          text: "Saturday instead? I’ll check with the sitter.",
          credit: true,
          note: "You worked around their commitment.",
        },
        {
          text: "Let me know when you’ve planned something.",
          credit: false,
          note: "You handed back the whole job.",
        },
        {
          text: "Couldn’t you leave dinner early?",
          credit: false,
          note: "An invitation should be easy to decline.",
        },
      ],
    },
  ],
  [
    "Mutual desire",
    "Talk about closeness openly.",
    "Ask what feels good. Either person can change their mind at any time.",
    {
      scene: "You’d like a cuddle. Your partner looks tired.",
      prompt: "It’s been a long day.",
      kind: "speech",
      replies: [
        {
          text: "Would you like to cuddle?",
          credit: true,
          note: "A question leaves room for either answer.",
        },
        {
          text: "I cooked. I’ve earned a cuddle.",
          credit: false,
          note: "Dinner creates no obligation.",
        },
        {
          text: "A kiss will make you feel better.",
          credit: false,
          note: "Ask before assuming what they want.",
        },
      ],
    },
    {
      scene: "Your partner declines.",
      prompt: "I need space tonight.",
      kind: "speech",
      replies: [
        {
          text: "Okay. I’ll give you space.",
          credit: true,
          note: "You respected their answer.",
        },
        {
          text: "Just five minutes?",
          credit: false,
          note: "Bargaining adds pressure.",
        },
        {
          text: "Even after I made dinner?",
          credit: false,
          note: "Bringing up dinner turns affection into a debt.",
        },
      ],
    },
  ],
  [
    "Reset the pattern",
    "Revisit an agreement when things change.",
    "Ask what changed before revisiting an agreement. If you fear retaliation, seek support when safe.",
    {
      scene: "You agreed to alternate family visits.",
      prompt: "I thought you’d visit my parents again.",
      kind: "speech",
      replies: [
        {
          text: "It’s my family’s turn. Did something happen?",
          credit: true,
          note: "You checked the plan and asked what changed.",
        },
        {
          text: "I’ll cancel with my parents.",
          credit: false,
          note: "You canceled before hearing why.",
        },
        {
          text: "Your family always expects too much.",
          credit: false,
          note: "Blame distracts from the decision.",
        },
      ],
    },
    {
      scene: "You learn why this weekend matters.",
      prompt: "Dad’s having surgery Monday. I’m worried.",
      kind: "speech",
      replies: [
        {
          text: "Let’s visit him Saturday, my family Sunday?",
          credit: true,
          note: "You took the worry seriously and offered a plan.",
        },
        {
          text: "It’s our turn. Just call him.",
          credit: false,
          note: "Acknowledge the worry before deciding.",
        },
        {
          text: "Fine, but you owe me two weekends.",
          credit: false,
          note: "Scorekeeping can get in the way of support.",
        },
      ],
    },
  ],
  ...tactics.map(({ title, summary, page, practice }): Lesson => [
    title,
    summary,
    page.method,
    ...practice[0],
  ]),
];
