import { tactics } from "./tactics.ts";
export type Teaching = {
  hook: string;
  idea: string;
  method: string;
  example: string;
  reply: string;
  why: string;
  cue: string;
  rehearse: string;
  check: string;
  takeaway: string;
};
export const teaching: Teaching[] = [
  {
    hook: "Urgent doesn’t always mean now.",
    idea: "When someone wants a quick answer, you might say yes just to end the pressure. Notice the first sign. Maybe you hold your breath or start talking faster.",
    method:
      "Breathe out. Name what you need to check. Say when you’ll answer, then follow through.",
    example: "The price goes up tonight. Can I book the trip?",
    reply: "Let me check what’s left after rent. I’ll tell you by eight.",
    why: "A deadline makes it easier to wait. Come back at eight, even if the answer is no.",
    cue: "I need ___ to check ___. I’ll get back to you by ___.",
    rehearse:
      "You’ve been asked to host dinner this weekend. You need to check your shifts.",
    check: "Did you say when you’ll answer? Try adding a time you can keep.",
    takeaway: "A pause is a promise to come back.",
  },
  {
    hook: "Find the one true part.",
    idea: "Fogging helps when a fair complaint comes wrapped in an insult. Separate the event from the label. You can own a missed errand without agreeing you’re unreliable.",
    method:
      "Listen for the fact you recognize. Acknowledge it briefly. Leave the exaggeration alone.",
    example: "You forgot the groceries. I can never count on you.",
    reply: "I did forget them. I’ll go back before the store closes.",
    why: "The reply deals with dinner. Arguing about “never” would put your whole history on trial. If nothing is true, you don’t have to agree.",
    cue: "You’re right about ___. I can ___.",
    rehearse:
      "You’re ten minutes late. Someone says you never respect their time.",
    check: "Did you own the delay without accepting “never”?",
    takeaway: "A mistake is a fact. A label is an opinion.",
  },
  {
    hook: "Notice when the question changes.",
    idea: "A frame is the story around a decision. A request to change plans can quietly turn into a test of love. Answering the test makes the actual decision disappear.",
    method:
      "Acknowledge the feeling. Say what you’re deciding. Offer another way to meet the need if you want to.",
    example: "If you loved me, you’d cancel tonight.",
    reply:
      "I love you. I’m still seeing Sam tonight. Could we have Sunday together?",
    why: "You can care about someone and keep a promise to a friend. Sunday is a real offer, not a way to prove yourself.",
    cue: "I care about ___. My plan is ___.",
    rehearse:
      "Someone says, “If you trusted me, you’d sign without reading it.”",
    check: "Did you bring the conversation back to reading the document?",
    takeaway: "Answer the real decision, not a test of your worth.",
  },
  {
    hook: "A repeated request needs no new excuse.",
    idea: "With every new explanation, the conversation can become a debate about your reasons. The broken record technique gives you one sentence you can calmly repeat.",
    method:
      "Choose a sentence. Acknowledge what you heard, repeat your answer once, then follow through.",
    example: "Everyone’s staying. Just one more drink?",
    reply: "I’m glad we came. I’m still leaving at ten.",
    why: "The warm opening lets you acknowledge the invitation. The departure time stays the same. If you feel threatened, focus on getting safe instead of repeating yourself.",
    cue: "I hear you. I’m still ___.",
    rehearse:
      "You’ve said you can’t lend out the car. Now they ask for just an hour.",
    check: "Did your answer stay clear when the request got smaller?",
    takeaway: "Keep your tone warm and your answer steady.",
  },
  {
    hook: "A clear no gives people time to plan.",
    idea: "A soft “maybe” can feel kind in the moment. If you already know you won’t do something, it can leave someone counting on you until the last minute.",
    method:
      "Say what you can’t do. Add a reason if you want. Offer only the help you’re actually willing to give.",
    example: "I told my folks you’d pick them up at seven.",
    reply: "I can’t drive tomorrow. I can send you the taxi number.",
    why: "The limit is clear. Sharing a number helps without making you responsible for booking the ride.",
    cue: "I can’t ___. I can ___.",
    rehearse:
      "A friend wants you to organize a party. You’d happily bring food.",
    check:
      "Would you still be comfortable with everything you offered tomorrow?",
    takeaway: "You can be generous about one thing and decline another.",
  },
  {
    hook: "Nobody else can see a silent deal.",
    idea: "A hidden bargain starts when you do a favor hoping it’ll earn something back. The other person may see a gift where you see a promise.",
    method:
      "Ask yourself whether you’d still offer the favor without a reward. Then say what you want separately.",
    example: "I didn’t realize cooking dinner meant I owed you a date.",
    reply:
      "You don’t. I miss going out together. Would you plan something for Friday?",
    why: "The other person can now answer a real invitation. Past favors don’t create a debt of time, affection or sex.",
    cue: "I realized I was hoping for ___. Would you ___?",
    rehearse:
      "You took the kids out last weekend hoping for a morning to yourself this week.",
    check:
      "Did you ask for the time you want without presenting a bill for last weekend?",
    takeaway: "Turn an unspoken expectation into a request.",
  },
  {
    hook: "Give your preference a voice.",
    idea: "If “whatever you want” comes out automatically, you may never find out where your preferences overlap. Start by imagining you’re choosing for yourself.",
    method:
      "Name one thing you’d enjoy. Leave room for the other person to want something different.",
    example: "Should we have everyone over for your birthday?",
    reply:
      "I’d love a quiet dinner with you. How about seeing friends next week?",
    why: "You said what would make the day special before looking for a compromise. Your partner can now plan with you.",
    cue: "I’d prefer ___. How does that sound?",
    rehearse:
      "You want to spend the holiday at home. Your partner wants to visit family.",
    check: "Did you name your own preference before suggesting a compromise?",
    takeaway: "A preference gives the other person something to work with.",
  },
  {
    hook: "Ask for the moment behind the label.",
    idea: "“You’re distant” is hard to act on. “You read messages while I was talking” gives you something concrete to understand and change.",
    method:
      "Ask for one example. Listen without interrupting. Check what you heard before you explain.",
    example: "You weren’t really there at dinner.",
    reply: "When did you feel that way? Was it when I checked my phone?",
    why: "A specific question invites a correction. Give them space to say it was something else. One example is enough to start.",
    cue: "Can you tell me when you noticed ___?",
    rehearse:
      "Someone says, “You never listen.” Ask for an example without sounding like you’re demanding evidence.",
    check: "Did you sound curious enough that they could answer honestly?",
    takeaway:
      "One concrete moment is easier to discuss than a whole personality.",
  },
  {
    hook: "Privacy can coexist with trust.",
    idea: "You decide what you share. A request for access to a phone can be a request for reassurance, but repeated demands, threats or monitoring deserve special care.",
    method:
      "If it feels safe, state what’s private. Ask what’s worrying them. You don’t have to trade passwords.",
    example: "If you’ve got nothing to hide, why can’t I read your messages?",
    reply: "I keep my messages private. What’s worrying you?",
    why: "You can offer a conversation while keeping your messages private. If you fear retaliation, skip the script. Your safety comes first.",
    cue: "I keep ___ private. We can talk about ___.",
    rehearse:
      "Imagine a low-pressure request to see your journal. Decide what you’d rather share in your own words.",
    check:
      "If you suspect monitoring, seek support from a trusted person or local abuse service on a safer device before changing settings. In immediate danger, contact local emergency services if safe.",
    takeaway: "You don’t have to prove trust by giving up privacy.",
  },
  {
    hook: "Repair the part that belongs to you.",
    idea: "When two people cause hurt in different ways, it can feel like admitting one mistake means accepting all the blame. Separate the actions.",
    method:
      "Name your action and its impact. Apologize. Say what you’ll change. Address any other hurt separately.",
    example: "You were late. You made me yell.",
    reply:
      "I’m sorry I left you waiting. I’ll call next time. Being yelled at hurt too.",
    why: "The apology stands on its own. You’ve taken responsibility for the delay and left the other person responsible for how they spoke.",
    cue: "I’m sorry I ___. Next time I’ll ___.",
    rehearse:
      "You interrupted someone who then insulted you. Apologize for cutting in, then address the insult.",
    check:
      "Did you apologize without a “but”? Is the change something you control?",
    takeaway: "A good apology names a change you can make.",
  },
  {
    hook: "Timing changes what people can hear.",
    idea: "A serious topic needs privacy, attention and enough time. Starting just before work can push both people toward a rushed decision.",
    method:
      "Name the topic, suggest a short time slot and check that it works for both of you.",
    example: "You seem worried. Is something going on?",
    reply:
      "It’s the budget. Can we take twenty minutes after dinner to look at it?",
    why: "Knowing the topic and length makes it easier to say yes or offer another time. If dinner runs late, pick another slot together.",
    cue: "Can we take ___ minutes to discuss ___ after ___?",
    rehearse:
      "You need a decision by tomorrow. Your partner is about to join a meeting.",
    check: "Is there enough time to think before the deadline?",
    takeaway: "When now is a bad time, agree on a better one.",
  },
  {
    hook: "Let one request land.",
    idea: "If you expect a no, you may explain your entire week before asking for help. The person listening has to guess what you actually need.",
    method:
      "Ask for one action at a specific time. Stop there. A few quiet seconds can mean they’re thinking.",
    example: "What would make mornings easier?",
    reply: "Could you handle breakfast on Tuesdays?",
    why: "A day and a task make the request easy to answer. Giving them time to think keeps the question open.",
    cue: "Could you ___ on ___?",
    rehearse:
      "You need half an hour alone after work. Ask for it in one breath, then pause.",
    check: "Could someone tell exactly what you wanted after hearing it once?",
    takeaway: "One clear sentence. Then give the other person a turn.",
  },
  {
    hook: "Offer a plan someone can change.",
    idea: "“We should go out more” expresses a wish. A day, an activity and an offer to handle a task turn it into an invitation.",
    method:
      "Suggest a plan. Offer one part you’ll handle. Check before you commit anyone’s time or money.",
    example: "I miss having evenings together.",
    reply: "Tacos on Friday? I can check with the sitter.",
    why: "You’ve taken on some of the work. If Friday won’t work, you can offer another night without handing all the planning back.",
    cue: "How about ___? I can take care of ___.",
    rehearse:
      "You both want a screen-free evening. Suggest a plan that’s easy to change.",
    check:
      "Can the other person decline or suggest something else without losing your help?",
    takeaway: "Initiative leaves room for a different answer.",
  },
  {
    hook: "Make it easy to say yes or no.",
    idea: "Wanting closeness and wanting space can both be true in the same room. Consent is freely given, specific and reversible. A yes to one thing is only a yes to that thing.",
    method:
      "Say what you’d like and ask. If you’re unsure, pause. If someone says stop, stop immediately.",
    example: "I’m exhausted. I think I need space tonight.",
    reply: "Of course. I’ll give you space.",
    why: "There’s no bargaining or demand for reassurance. Respecting a no makes it easier for either person to speak honestly next time.",
    cue: "I’d like ___. Would you like that too?",
    rehearse:
      "Ask for a hug. Imagine hearing “not tonight” and practice accepting it without asking again.",
    check:
      "Could both people change their minds freely? Nobody owes affection for a favor.",
    takeaway: "A real invitation makes either answer safe.",
  },
  {
    hook: "Get the facts before changing the plan.",
    idea: "An agreement can still matter when circumstances change. Pause long enough to find out what’s different before giving in or digging in.",
    method:
      "Recall the plan. Ask what changed. Decide whether you want to offer another option.",
    example:
      "I know it’s your family’s turn, but Dad’s surgery is Monday. I’m worried.",
    reply:
      "I get why you want to see him. Could we visit him Saturday and my folks Sunday?",
    why: "You took the new information seriously while keeping both families in view. An exception can be a choice you make together.",
    cue: "We agreed on ___. What’s changed?",
    rehearse:
      "You’ve agreed to split a job. Now you’re asked to do it all. Ask what changed before answering.",
    check:
      "Are you choosing freely? If you’re afraid to disagree, seek trusted support when it’s safe.",
    takeaway: "You can adapt an agreement without abandoning your say.",
  },
  ...tactics.map((t) => t.page),
];
