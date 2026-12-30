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
  {
    title: "Triangulation",
    summary: "Step out of a two-against-one argument.",
    page: {
      hook: "Who gets a vote?",
      idea: "“Everyone agrees with me” can make you defend yourself to an invisible jury. Friends can offer advice. The pressure starts when their opinion is used to shut yours down.",
      method:
        "Ask what the person in front of you wants. Keep other people out of the role of referee.",
      example: "Even your brother thinks you should sell the bike.",
      reply: "What worries you about keeping it?",
      why: "You can talk about cost or space without arguing about what your brother said.",
      cue: "What’s your concern about ___?",
      rehearse: "Your partner says the whole family thinks you work too much.",
      check: "Can you ask what your partner misses without polling the family?",
      takeaway: "Bring the conversation back to the two of you.",
    },
    practice: [
      [
        say(
          "My friends all say we should move.",
          "What do you like about moving?",
          "Which friends said that?",
          "My friends say we should stay.",
          "Ask for a reason you can discuss.",
          "You’re weighing up a longer commute.",
        ),
        say(
          "They think we need more space.",
          "Where do you feel cramped?",
          "Have them pay the rent.",
          "I guess they have a point. Let’s move.",
          "Look for a concrete need.",
        ),
      ],
      [
        say(
          "Your sister says you’re stingy too.",
          "Which expense are you worried about?",
          "I’ll call her right now.",
          "Fine. I’ll cover everything.",
          "Ask about the money rather than the label.",
          "You’re splitting holiday costs.",
        ),
        say(
          "She thinks you should pay for dinner.",
          "What split seems fair to you?",
          "She can set the budget then.",
          "I’ll ask Dad what he thinks.",
          "Negotiate with the person sharing the bill.",
        ),
      ],
      [
        say(
          "Tell Sam I’m right about the party.",
          "Please talk to Sam directly.",
          "I’ll make Sam see sense.",
          "I’ll tell Sam you’re wrong.",
          "Decline the messenger role.",
          "You’re being pulled into a family fight.",
        ),
        say(
          "Whose side are you on?",
          "I care about you both. I’ll sit this out.",
          "Whoever asks first.",
          "Yours, if you keep me out of it.",
          "You can care without taking sides.",
        ),
      ],
    ],
  },
  {
    title: "Loaded questions",
    summary: "Catch the assumption hidden in a question.",
    page: {
      hook: "Does either answer trap you?",
      idea: "A question like “Why are you hiding things?” assumes you’re hiding something. Answer too quickly and you can end up accepting a claim you dispute.",
      method:
        "Correct the assumption in one sentence. Ask which specific event led to the question.",
      example: "When will you stop putting work ahead of me?",
      reply: "I care about our time. Is this about working late yesterday?",
      why: "The two of you can discuss last night without deciding where everyone ranks.",
      cue: "I see it differently. Is this about ___?",
      rehearse:
        "You took an hour to reply. Someone asks why you enjoy ignoring them.",
      check:
        "Can you explain the delay without accepting a motive you didn’t have?",
      takeaway: "Check what the question assumes.",
    },
    practice: [
      [
        say(
          "Why did you sneak out?",
          "I left for a run. What worried you?",
          "I won’t sneak out again.",
          "Why are you spying on me?",
          "Describe the ordinary event plainly.",
          "You went running before sunrise.",
        ),
        say(
          "Why keep it secret?",
          "I thought you were asleep.",
          "I’m just secretive, I guess.",
          "Why do you need to know everything?",
          "A short fact can clear up the misunderstanding.",
        ),
      ],
      [
        say(
          "How long have you been wasting money?",
          "Which purchase do you mean?",
          "Just this month.",
          "Less often than you.",
          "Ask for a specific expense.",
          "Your partner saw a large payment.",
        ),
        say(
          "That huge charge on Monday.",
          "That was our annual insurance.",
          "Fine, I waste money.",
          "You never read the bills.",
          "Answer the specific concern once it’s clear.",
        ),
      ],
      [
        say(
          "Why are you embarrassed by me?",
          "I’m not. Is this about the photo?",
          "I’ll post it to prove I’m not.",
          "Why are you so needy?",
          "Separate your privacy choice from their fear.",
          "You declined to post a couple photo.",
        ),
        say(
          "Why else would you hide us?",
          "I keep my personal life offline.",
          "Fine. I’ll post it now.",
          "You’re imagining things.",
          "State your reason without accepting the accusation.",
        ),
      ],
    ],
  },
  {
    title: "False urgency",
    summary: "Check the clock before you commit.",
    page: {
      hook: "Who set the deadline?",
      idea: "A rushed decision can keep you from reading the terms or asking for advice. Some deadlines are real. Check what actually changes if you wait.",
      method:
        "Ask for the deadline in writing. If the risk is big and you can’t verify it, let the offer go.",
      example: "Transfer the deposit now or we lose the place.",
      reply: "I’ll check with the rental office first.",
      why: "An independent check gives you more than a countdown to base the decision on.",
      cue: "Before I agree, I’ll check ___ with ___.",
      rehearse:
        "You’re told to sign a loan before the bank closes in ten minutes.",
      check: "What would you need to know even if you had all day?",
      takeaway: "A deadline leaves you the option to pass.",
    },
    practice: [
      [
        say(
          "The deal ends in five minutes!",
          "Where does it list the deadline?",
          "Buy two before it ends.",
          "I’ll read the terms afterward.",
          "Check the source of the urgency.",
          "A holiday package looks unusually cheap.",
        ),
        say(
          "There’s no time to check.",
          "I’m okay missing this deal.",
          "Use my card then.",
          "I’ll book and hope for a refund.",
          "A discount can still cost more than passing.",
        ),
      ],
      [
        say(
          "Say yes now. They need a head count.",
          "When do they need a final number?",
          "Sure, I’ll get out of work somehow.",
          "Tell them yes and I’ll decide later.",
          "Ask for the actual cutoff.",
          "A wedding overlaps a possible work trip.",
        ),
        say(
          "By Friday, apparently.",
          "I’ll check work and reply Thursday.",
          "Then why are you always rushing me?",
          "I’ll just ignore it.",
          "Use the available time and follow through.",
        ),
      ],
      [
        say(
          "Just sign before the agent leaves.",
          "I need the full contract first.",
          "Show me where to sign.",
          "Can you read me the highlights?",
          "Read what you would be bound by.",
          "Your name would go on a lease.",
        ),
        say(
          "Someone else might get it.",
          "Then we may have to keep looking.",
          "I’ll sign if you promise it’s fine.",
          "I’ll skip the last few pages.",
          "Keep your standard even if the risk of missing out is real.",
        ),
      ],
    ],
  },
  {
    title: "Baiting",
    summary: "Recognize a push for a reaction.",
    page: {
      hook: "That jab hit a nerve.",
      idea: "A personal jab can draw you into an outburst. Suddenly the argument is about your reaction. You don’t need to know whether the jab was deliberate to take a pause.",
      method:
        "Notice the urge to hit back. Slow your voice. Return to the decision or leave the discussion if it keeps happening.",
      example: "Go on, lose it like your dad.",
      reply: "Leave my dad out of it. I’m taking a break.",
      why: "You set a limit before the conversation becomes a contest over who can hurt whom.",
      cue: "Leave ___ out of it. I’ll come back at ___.",
      rehearse:
        "During a talk about chores, someone mocks your last job interview.",
      check: "Did you resist the urge to land a better insult?",
      takeaway: "You get to choose your next sentence.",
    },
    practice: [
      [
        say(
          "Too scared to disagree with me?",
          "I disagree. Let’s look at the price.",
          "I’ll show you scared.",
          "Fine, buy it.",
          "Address the purchase, not the dare.",
          "You think a new car costs too much.",
        ),
        say(
          "You’ve always been cheap.",
          "I’m willing to discuss the numbers.",
          "At least I have savings.",
          "I’ll buy it just to prove you wrong.",
          "Bring it back to the budget.",
        ),
      ],
      [
        say(
          "Go on, yell. I know you want to.",
          "I need a minute outside.",
          "YOU want me to yell!",
          "You haven’t seen angry yet.",
          "Take a pause before your voice rises.",
          "You feel your jaw tighten.",
        ),
        say(
          "Running away again?",
          "I’ll come back at eight.",
          "Say that one more time.",
          "Fine, I’ll stay and fight.",
          "A return time keeps the break clear.",
        ),
      ],
      [
        say(
          "Even your ex knew you’d mess up.",
          "I missed the turn. Let’s reroute.",
          "At least my ex could drive.",
          "Read the map yourself then.",
          "Own the mistake without taking the bait.",
          "You’re navigating on a road trip.",
        ),
        say(
          "Can’t take a joke?",
          "Skip the digs. The next exit works.",
          "I’ll make a joke about you next.",
          "Sorry I’m so sensitive.",
          "Name the limit and the next step.",
        ),
      ],
    ],
  },
  {
    title: "Minimizing",
    summary: "Hold onto the impact of what happened.",
    page: {
      hook: "“It was only a joke.”",
      idea: "Someone may mean no harm and still hurt you. Repeatedly dismissing the impact can wear you down until you stop asking for a change.",
      method:
        "Name the behavior and its effect. Ask for one change you could both recognize next time.",
      example: "It was one little story. Nobody cared.",
      reply: "I felt exposed. Please ask before sharing my medical news.",
      why: "Your privacy request stands even if nobody else thought the story was a big deal.",
      cue: "When you ___, I felt ___. Please ___.",
      rehearse:
        "A private nickname gets laughs at dinner. You’re told to lighten up.",
      check: "What would you like them to do differently next time?",
      takeaway: "You don’t need a vote on how it felt.",
    },
    practice: [
      [
        say(
          "It was just ten minutes.",
          "I missed my train. Please text next time.",
          "You ruined my entire week.",
          "I guess it didn’t matter.",
          "Connect the delay to its effect.",
          "Your ride arrived late.",
        ),
        say(
          "You can catch another one.",
          "Yes. I still need a heads-up.",
          "Forget it, I’m overreacting.",
          "Next time I’ll make you wait.",
          "A solution today can coexist with a future request.",
        ),
      ],
      [
        say(
          "Everyone laughed at the picture.",
          "I felt embarrassed. Please take it down.",
          "How many people liked it?",
          "I’ll post yours next.",
          "Ask for a specific repair.",
          "A photo of you asleep was posted.",
        ),
        say(
          "It’s barely been up an hour.",
          "Please remove it now.",
          "Okay, leave it till tomorrow.",
          "I’ll embarrass you too.",
          "Keep the request clear.",
        ),
      ],
      [
        say(
          "It’s only a few dollars.",
          "We need that for the bus home.",
          "You’re terrible with money.",
          "I’m silly for bringing it up.",
          "Explain why a small amount matters.",
          "You’re down to your last cash.",
        ),
        say(
          "We’ll figure it out later.",
          "Let’s set the fare aside now.",
          "I’ll just walk home alone.",
          "Fine, spend it all.",
          "Protect the immediate need.",
        ),
      ],
    ],
  },
  {
    title: "Love bombing",
    summary: "Keep your pace when affection comes fast.",
    page: {
      hook: "Can you slow things down?",
      idea: "Big gestures can be lovely. Pay attention when intense attention comes with pressure to commit quickly or anger when you ask for space.",
      method:
        "Keep your usual routines. Set a pace that suits you. Notice whether your partner respects it over time.",
      example: "I’ve never felt this way. Let’s move in next week.",
      reply: "I like what we have. I’m keeping my place for now.",
      why: "You can enjoy the connection while leaving a big decision for later. Their response to your limit matters.",
      cue: "I’m enjoying ___. I’m not ready for ___ yet.",
      rehearse:
        "After three dates, you’re asked to spend every night together.",
      check:
        "Would you still choose this pace if you weren’t afraid of losing their attention?",
      takeaway: "You can like someone and take your time.",
    },
    practice: [
      [
        say(
          "I bought us tickets for a whole month away!",
          "That’s generous. I can’t take a month.",
          "I’ll quit my job to go.",
          "I owe you a month now.",
          "A surprise still needs your agreement.",
          "You’ve been dating two weeks.",
        ),
        say(
          "But it’s already paid for.",
          "I wish you’d checked with me first.",
          "Then I have no choice.",
          "I’ll go into debt to make it work.",
          "A purchase made without you doesn’t decide for you.",
        ),
      ],
      [
        say(
          "Let’s spend every evening together.",
          "I’d love Friday. Thursday is my class.",
          "I’ll drop the class for you.",
          "I’ll try to never need time alone.",
          "Keep a routine that matters to you.",
          "A new relationship is getting intense.",
        ),
        say(
          "I thought we were inseparable.",
          "I like you. I also love my class.",
          "Then I’ll prove it by skipping.",
          "Maybe I should stop going.",
          "Make room for both parts of your life.",
        ),
      ],
      [
        say(
          "I want you to have a key right now.",
          "I’d like to wait a while.",
          "I’ll give you mine too, to be fair.",
          "If I say no, will you leave?",
          "You can wait before exchanging access.",
          "You’re still getting to know each other.",
        ),
        say(
          "Don’t you feel what I feel?",
          "I feel close. I still want to wait.",
          "I’ll take it to show I care.",
          "You decide when I’m ready.",
          "Closeness doesn’t set a deadline.",
        ),
      ],
    ],
  },
  {
    title: "Future faking",
    summary: "Weigh big promises against follow-through.",
    page: {
      hook: "What happened last time?",
      idea: "A bright promise keeps you agreeing to costs today. When the same promise keeps slipping, look at the pattern before risking more. Plans can fall through honestly too.",
      method:
        "Ask for one small, observable step. Wait for it before making a bigger commitment of your own.",
      example: "Cover rent again and next month I’ll pay you back double.",
      reply: "Let’s settle last month’s share before I lend more.",
      why: "You can base a lending decision on what’s been repaid, even if the new promise sounds sincere.",
      cue: "Before I commit to ___, I need to see ___.",
      rehearse:
        "You’ve been promised help with every move. You’re packing alone again.",
      check: "What small action would tell you the plan is underway?",
      takeaway: "Let follow-through guide your next commitment.",
    },
    practice: [
      [
        say(
          "I’ll handle all the planning next year.",
          "Can you book this week’s appointment?",
          "Then I’ll do everything until January.",
          "I’ll believe anything at this point.",
          "Ask for a step that can happen today.",
          "You’ve managed every appointment for months.",
        ),
        say(
          "Soon, I promise.",
          "When can you make the call?",
          "I’ll call and say you did it.",
          "Let’s forget about it again.",
          "Agree on a concrete time.",
        ),
      ],
      [
        say(
          "We’ll open a shop together someday.",
          "Let’s build a budget before I invest.",
          "I’ll transfer my savings today.",
          "I’ll resign tomorrow to get ready.",
          "Check feasibility before risking money.",
          "You’ve heard this plan several times.",
        ),
        say(
          "I’ll do the numbers after you pay.",
          "I’m waiting for the budget.",
          "I’ll send half to show faith.",
          "I’ll borrow the deposit instead.",
          "Keep the order of steps clear.",
        ),
      ],
      [
        say(
          "Once you move here, I’ll find us a place.",
          "I need housing sorted before I move.",
          "I’ll give notice today.",
          "I’ll sleep in my car if I have to.",
          "Protect your housing while the plan is uncertain.",
          "Two earlier housing plans fell through.",
        ),
        say(
          "Trust me this time.",
          "Let’s look at listings together first.",
          "I’ll skip the paperwork.",
          "I’ll cancel my lease to prove it.",
          "A small joint step can test the plan.",
        ),
      ],
    ],
  },
  {
    title: "Isolation",
    summary: "Protect ties with people you trust.",
    page: {
      hook: "Is your world getting smaller?",
      idea: "One disagreement about a friend is ordinary. Look for a pattern of canceled visits, punished calls or demands to cut off everyone who could help you.",
      method:
        "Keep a safe connection. If contact could trigger retaliation, use a safer device or speak privately with a trusted person when you can.",
      example: "Why do you need anyone else when you’ve got me?",
      reply: "I love our time together. I need friends too.",
      why: "If it feels safe to speak up, you can name both needs. If you feel afraid, focus on reaching support privately.",
      cue: "Could we talk privately when ___?",
      rehearse:
        "You’ve missed four visits with a friend. You have a quiet moment together at work.",
      check:
        "Who could listen without confronting your partner or sharing what you say?",
      takeaway: "Keep a safe way to reach someone you trust.",
    },
    practice: [
      [
        say(
          "Cancel your weekly game. We need time.",
          "I’m keeping the game. How about Friday?",
          "I’ll quit the team.",
          "I’ll stop seeing them for a month.",
          "Offer time together while protecting a routine.",
          "You feel safe saying no.",
        ),
        say(
          "Why do they come first?",
          "There’s room for both.",
          "I’ll ask them to stop inviting me.",
          "I’ll rank everyone for you.",
          "Avoid turning relationships into a contest.",
        ),
      ],
      [
        say(
          "You’ve gone quiet. Are you okay?",
          "Can we talk somewhere private?",
          "Ask my partner what’s wrong.",
          "Post about it in our group chat.",
          "Choose a private setting for sensitive details.",
          "A friend asks while others are nearby.",
        ),
        say(
          "Should I call your partner?",
          "Please don’t. Just listen for now.",
          "Yes, confront them right away.",
          "Tell everyone first.",
          "Decide together what kind of help feels safe.",
        ),
      ],
      [
        say(
          "Can I text you to check in?",
          "My phone’s monitored. Let’s talk here.",
          "Text all the details tonight.",
          "Send it to our shared inbox.",
          "Pick a channel you know is safer.",
          "You’re alone with a trusted colleague.",
        ),
        say(
          "When can we catch up again?",
          "Could we walk at lunch tomorrow?",
          "Call our home phone after midnight.",
          "Leave a note on our front door.",
          "Choose a routine opportunity for private contact.",
        ),
      ],
    ],
  },
  {
    title: "Financial control",
    summary: "Recognize restrictions on basic needs.",
    page: {
      hook: "Who can use the money?",
      idea: "A shared budget lets both people have a say. Warning signs include withheld essentials, forced debt and one person blocking the other from seeing their own pay.",
      method:
        "If it’s safe, ask for direct access to information. If asking could put you at risk, seek confidential help from a bank or local support service.",
      example: "I’ll explain the loan later. Just put your name here.",
      reply: "I need to read it and speak to the lender first.",
      why: "A signature can leave you responsible for a debt. A private conversation gives you space to ask what you’d owe.",
      cue: "Can I speak to someone privately about ___?",
      rehearse:
        "You’re at the bank and can’t access your own wages. A staff member offers help.",
      check:
        "If messages are monitored, tell staff which contact methods are safe.",
      takeaway: "You deserve a say in debts and access to essentials.",
    },
    practice: [
      [
        say(
          "Give me your bank PIN for the bills.",
          "Let’s set up bill payments together.",
          "I’ll send my PIN now.",
          "I’ll write it on the card.",
          "Bills can be paid without sharing a private PIN.",
          "You want to split bills safely.",
        ),
        say(
          "It’s easier if I have your login.",
          "I’ll ask the bank about shared options.",
          "I’ll use one password for us both.",
          "I’ll forward every security code.",
          "Use bank-approved access options.",
        ),
      ],
      [
        say(
          "What brings you in today?",
          "I’m being pushed to borrow money.",
          "Just give me the form to sign.",
          "Ask my partner to decide for me.",
          "Explain the pressure to someone who can help.",
          "You’re speaking privately with a lender.",
        ),
        say(
          "May we send a letter home?",
          "That’s unsafe. What else can we use?",
          "Sure, even though my mail is opened.",
          "Send it to our shared email instead.",
          "Ask about confidential communication.",
        ),
      ],
      [
        say(
          "How can I help today?",
          "I can’t access money for my medication.",
          "I’ll skip my medication for now.",
          "I’ll wait until it gets worse.",
          "Name the essential need first.",
          "You’re speaking privately with a support worker.",
        ),
        say(
          "Would a call home help?",
          "Let’s discuss safer options first.",
          "Yes, demand payment from my partner.",
          "Leave a detailed voicemail at home.",
          "Discuss retaliation risks before involving others.",
        ),
      ],
    ],
  },
  {
    title: "Digital monitoring",
    summary: "Notice when sharing becomes surveillance.",
    page: {
      hook: "Can you turn sharing off?",
      idea: "Location sharing can be useful when both people choose it. Pressure to prove your whereabouts, hand over passwords or explain every stop can signal control.",
      method:
        "If it’s safe, agree on limits. If changing settings might alert someone and put you at risk, get help on a safer device before making changes.",
      example: "Leave tracking on all day so I know you’re honest.",
      reply:
        "I’m happy to text when I arrive. I want the rest of my day private.",
      why: "When it’s safe to negotiate, a check-in can meet a practical need without giving continuous access.",
      cue: "I’m comfortable sharing ___ until ___.",
      rehearse:
        "You shared your route for a late drive. Now you’re expected to share every trip.",
      check:
        "Can you decline safely? If you’re afraid of the reaction, seek private support first.",
      takeaway: "Choose what to share, with whom and for how long.",
    },
    practice: [
      [
        say(
          "Keep your location on after the hike.",
          "I agreed to share until we got back.",
          "Okay, I’ll leave it on forever.",
          "Only if I can track you too.",
          "Keep the original time limit.",
          "You’re back home and feel safe declining.",
        ),
        say(
          "How will I know you’re safe?",
          "I can check in on longer trips.",
          "I’ll send a photo every hour.",
          "I’ll explain every stop I make.",
          "Offer only the check-ins you want.",
        ),
      ],
      [
        say(
          "Show me your chats if you have nothing to hide.",
          "What’s worrying you? My chats are private.",
          "I’ll show just one friend’s messages.",
          "Let’s trade unlocked phones.",
          "Ask about the worry while protecting privacy.",
          "You feel safe setting a phone boundary.",
        ),
        say(
          "Just let me read the last one.",
          "I won’t share someone else’s messages.",
          "Only if you promise not to scroll.",
          "I’ll send a screenshot instead.",
          "Other people’s privacy matters too.",
        ),
      ],
      [
        say(
          "Can I send advice to your phone?",
          "I think it’s monitored. Let’s talk here.",
          "Text it to the shared tablet.",
          "Send it to the family account.",
          "Use a channel outside the suspected monitoring.",
          "You’re visiting a support service in person.",
        ),
        say(
          "What are you most concerned about?",
          "Would a settings change alert them?",
          "I’ll change everything during a fight.",
          "I’ll confront them alone tonight.",
          "Plan around possible alerts before changing access.",
        ),
      ],
    ],
  },
];
