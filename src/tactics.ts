import type { Round } from "./lessons.ts";
import type { Teaching } from "./teaching.ts";

type Tactic = {
  title: string;
  summary: string;
  page: Teaching;
  practice: [Round, Round][];
};
function say(
  prompt: string,
  reply: string,
  other: string,
  third: string,
  tip: string,
  scene = "",
): Round {
  return {
    scene,
    prompt,
    tip,
    kind: "speech",
    replies: [reply, other, third].map((text, index) => ({
      text,
      credit: index === 0,
    })),
  };
}
export const tactics: Tactic[] = [
  {
    title: "Gaslighting",
    summary: "Keep your footing when facts get denied.",
    page: {
      hook: "Can you trust your memory?",
      idea: "People remember things differently. Watch for repeated denials of things you can verify, especially when they come with digs at your sanity.",
      method:
        "Check one fact. Say what you remember once. If you feel unsafe, step away and talk to someone you trust.",
      example: "I never agreed to Friday. You’re imagining things again.",
      reply: "Your text says Friday. Does that still work?",
      why: "You can check the plan without defending your memory. If the digs keep coming, you can end the conversation.",
      cue: "I remember ___. Let’s check ___.",
      rehearse:
        "You’re told you invented the spending limit you both wrote down.",
      check:
        "Can you name one fact without getting pulled into a fight over who’s sane?",
      takeaway: "You can check a fact and leave the argument.",
    },
    practice: [
      [
        say(
          "You made that time up.",
          "The invite says six. Has it changed?",
          "Maybe I did. You pick.",
          "You always twist things.",
          "Use the invitation to settle the time.",
          "You both accepted a dinner invite.",
        ),
        say(
          "You’re so confused lately.",
          "I’m asking about dinner.",
          "Tell me what else I forgot.",
          "You’re the confused one.",
          "Stay with the concrete question.",
        ),
      ],
      [
        say(
          "I never said I’d pay half.",
          "Let’s look at our messages.",
          "Fine, I’ll pay it all.",
          "So now you’re lying?",
          "Check the agreement before paying.",
          "You agreed by text to split repairs.",
        ),
        say(
          "You can’t trust your own head.",
          "I’m taking a break from this.",
          "I’ll prove every word.",
          "Maybe you should handle my money.",
          "A personal attack is a good reason to step away.",
        ),
      ],
      [
        say(
          "You imagined me asking for a lift.",
          "I remember you asking yesterday.",
          "I must be losing it.",
          "Admit it or walk home.",
          "You can state your memory without forcing agreement.",
          "You came to pick up your partner.",
        ),
        say(
          "Your memory’s a joke.",
          "I’ll talk when the jokes stop.",
          "I’ll call everyone who heard you.",
          "Sorry for getting confused.",
          "Set a limit on ridicule.",
        ),
      ],
    ],
  },
  {
    title: "Guilt-tripping",
    summary: "Spot affection turned into a debt.",
    page: {
      hook: "When a favor gets a price tag",
      idea: "A past kindness gets used to make saying no feel disloyal. Notice when a request turns into a test of how much you care.",
      method:
        "Thank them for what they did. Decide what you can offer today. Keep those two sentences separate.",
      example: "After all the weekends I gave up, you won’t cancel one game?",
      reply: "I appreciate those weekends. I’m still playing tonight.",
      why: "Gratitude gets a voice. So does your choice. If the workload feels uneven, give that its own conversation.",
      cue: "I appreciated ___. Today I can ___.",
      rehearse:
        "You’re asked to cover a shift because your partner once drove you to work.",
      check:
        "Did you promise more than you wanted just to stop feeling guilty?",
      takeaway: "You can be grateful and still say no.",
    },
    practice: [
      [
        say(
          "I helped you move. You owe me.",
          "Thanks again. I can help till noon.",
          "Fine, I’ll stay all day.",
          "I never asked for your help.",
          "Offer the time you actually have.",
          "You have two hours to help pack.",
        ),
        say(
          "Only two hours after all I did?",
          "Yes. What needs doing first?",
          "I’ll cancel my plans.",
          "Let’s count the hours you gave me.",
          "Use the time instead of bargaining over gratitude.",
        ),
      ],
      [
        say(
          "If you cared, you’d lend me more.",
          "I care. I can’t lend you more.",
          "I’ll put it on my card.",
          "Prove you care about me first.",
          "Separate affection from the loan.",
          "Another loan would leave you short.",
        ),
        say(
          "So I mean nothing to you?",
          "You matter. My answer’s still no.",
          "How much would prove it?",
          "You’re being ridiculous.",
          "Reassure once and keep the limit.",
        ),
      ],
      [
        say(
          "I skipped my trip for you last year.",
          "I remember. I’m keeping my plans.",
          "Fine, I’ll stay home too.",
          "That was your mistake.",
          "Recognize the sacrifice without copying it.",
          "Your partner wants you to cancel a visit.",
        ),
        say(
          "I guess I’m the only one who gives.",
          "Can we talk about that tomorrow?",
          "I’ll cancel if you stop.",
          "I give way more than you.",
          "Make space for fairness outside the immediate decision.",
        ),
      ],
    ],
  },
  {
    title: "Blame reversal",
    summary: "Keep a concern from turning into your trial.",
    page: {
      hook: "Who’s answering for what?",
      idea: "You raise a concern. Suddenly you’re defending your character and the original issue disappears. A countercomplaint can be fair and still derail the talk.",
      method:
        "Own any part that’s yours. Give the other concern a turn after you finish the first one.",
      example: "I shared your news because you never tell my family anything.",
      reply:
        "Let’s talk about family next. Will you ask before sharing my news?",
      why: "You give both topics room while keeping the request for privacy clear.",
      cue: "We can discuss ___. First, can we agree on ___?",
      rehearse:
        "You ask about a missed pickup. The reply is a complaint about your cooking.",
      check: "Did you come back to one specific request?",
      takeaway: "Two concerns can take two turns.",
    },
    practice: [
      [
        say(
          "You were late last month too.",
          "I was. Can we fix today’s pickup?",
          "Mine was only ten minutes.",
          "Forget I mentioned it.",
          "Own your part and return to today.",
          "You need a pickup plan after a missed ride.",
        ),
        say(
          "So it’s all my fault?",
          "I want a backup plan. Who can drive?",
          "Yes, obviously.",
          "No, it’s all on me.",
          "Move from fault to a practical plan.",
        ),
      ],
      [
        say(
          "You’re controlling for asking.",
          "I’m asking about the shared charge.",
          "List how I’m controlling.",
          "Sorry. Spend what you like.",
          "Keep the shared bill in view.",
          "An unfamiliar fee hit your joint account.",
        ),
        say(
          "You buy stuff too.",
          "Yes. Which bill is this?",
          "Let’s debate my spending first.",
          "You waste far more.",
          "A short acknowledgment leaves space for the question.",
        ),
      ],
      [
        say(
          "You yelled too.",
          "I did. I’m sorry. Can we both pause?",
          "You started it.",
          "Then I guess we’re even.",
          "Take responsibility for your own volume.",
          "You both raised your voices.",
        ),
        say(
          "You made me shout.",
          "I own my tone. You own yours.",
          "I’ll take all the blame.",
          "I can make you shout again.",
          "Separate responsibility for each person’s actions.",
        ),
      ],
    ],
  },
  {
    title: "Moving goalposts",
    summary: "Notice when the deal keeps changing.",
    page: {
      hook: "Wasn’t that the deal?",
      idea: "Each time you meet a condition, a new one appears. Plans can change. Watch for a pattern where only one person gets to change the terms.",
      method:
        "Restate the original agreement. Treat each extra condition as a fresh request you can accept or decline.",
      example: "Sure, you cleaned up. Now do the laundry before you go.",
      reply: "We agreed on the kitchen. I can do laundry tomorrow.",
      why: "You name what you finished and give the extra job its own answer.",
      cue: "We agreed on ___. I can do ___ later.",
      rehearse:
        "You hit a savings target for a trip. Now you’re told to save twice as much.",
      check: "Can you ask what changed before agreeing to a new target?",
      takeaway: "A new condition needs a new agreement.",
    },
    practice: [
      [
        say(
          "Now we need another thousand.",
          "We hit our target. What changed?",
          "I’ll work weekends then.",
          "You just hate traveling.",
          "Check whether a cost actually changed.",
          "You saved the agreed amount for a trip.",
        ),
        say(
          "I just want a cushion.",
          "Let’s price the risks together.",
          "Name any amount. I’ll do it.",
          "Your worries don’t count.",
          "Turn a vague condition into a shared decision.",
        ),
      ],
      [
        say(
          "Paint the hall before you leave too.",
          "I agreed to the door. That’s done.",
          "Fine, hand me the brush.",
          "You’re never satisfied.",
          "Make the original scope explicit.",
          "You finished the job before a family visit.",
        ),
        say(
          "It’s only one more wall.",
          "I’ll look at it on Sunday.",
          "I’ll skip the visit.",
          "Then paint it yourself for once.",
          "Offer a separate time if you want to help.",
        ),
      ],
      [
        say(
          "Now I need your passwords too.",
          "I shared my plans. My logins stay mine.",
          "Just the email password then.",
          "Only if I get yours.",
          "Keep control of private accounts.",
          "Sharing your itinerary was meant to settle a worry.",
        ),
        say(
          "Then how can I trust you?",
          "We can talk without swapping logins.",
          "I’ll send screenshots every hour.",
          "You can watch me sign in.",
          "Reassurance doesn’t require surveillance.",
        ),
      ],
    ],
  },
  {
    title: "Silent treatment",
    summary: "Tell a cooling-off break from pressure.",
    page: {
      hook: "When silence has a condition",
      idea: "A pause can help people cool down. Pay attention when contact repeatedly resumes only after you give in. Silence alone can’t tell you why.",
      method:
        "Offer one time to reconnect. Give space. Keep your decision separate from the urge to get a response.",
      example: "I’ll talk to you when you cancel your plans.",
      reply: "I’m keeping my plans. I’m free to talk after dinner.",
      why: "You leave a way back into the conversation without trading your plans for contact.",
      cue: "I’ll give you space. I’m available at ___.",
      rehearse:
        "After a disagreement, your partner stops replying. You’re about to send a fifth text.",
      check:
        "Have you already offered a time? If so, put the phone down for a while.",
      takeaway: "One invitation is enough.",
    },
    practice: [
      [
        say(
          "I need an hour to cool off.",
          "Okay. Let’s check in at seven.",
          "We have to fix this now.",
          "So you’re punishing me?",
          "Respect a clear, time-limited break.",
          "It’s six. The conversation got heated.",
        ),
        say(
          "Can we keep the evening quiet?",
          "Sure. How about tomorrow at nine?",
          "Only if you admit I’m right.",
          "Then I’ll ignore you tomorrow.",
          "Agree on another time without retaliation.",
        ),
      ],
      [
        say(
          "No talking until you say yes.",
          "I’m open to talking. It’s still a no.",
          "Okay, yes. Just talk to me.",
          "I’ll freeze you out too.",
          "Avoid bargaining for contact.",
          "You declined an expensive purchase.",
        ),
        say(
          "Then we’re done talking.",
          "I’ll give you space.",
          "How about half the money?",
          "I’ll keep asking until you answer.",
          "Let the conversation end for now.",
        ),
      ],
      [
        say(
          "I’ll answer when you skip the party.",
          "I’m going. I can talk before I leave.",
          "I’ll stay if you answer.",
          "I’ll block you first.",
          "Offer a conversation on your own terms.",
          "Your partner wants you to miss a birthday.",
        ),
        say(
          "Don’t bother calling then.",
          "Okay. I’ll stop calling tonight.",
          "I’ll call till you pick up.",
          "I’ll cancel just this once.",
          "Respect the request for space and keep your plans.",
        ),
      ],
    ],
  },
];
