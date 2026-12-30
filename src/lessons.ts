export type Reply = { text: string; credit: boolean; note?: string };
export type Round = {
  scene: string;
  prompt: string;
  kind: "speech" | "action" | "event";
  replies: Reply[];
  tip?: string;
};
type Lesson = [string, string, string, Round, Round];
export const levels = ["Stay grounded", "Speak directly", "Lead with care"];
export const lessons: Lesson[] = [
  [
    "Taking a pause",
    "Give yourself time to think.",
    "If you feel rushed, take a slow breath. Say how much time you need and when you’ll come back. Then follow through.",
    {
      scene:
        "It’s ten to eight. Your partner has found a vacation deal, but you’re unsure you can afford it.",
      prompt: "The price might go up. Can I book it now?",
      kind: "speech",
      replies: [
        {
          text: "Give me ten minutes to check our budget. Let’s decide at eight.",
          credit: true,
          note: "Ten minutes gives you time to check the numbers and lets your partner know when to expect an answer.",
        },
        {
          text: "If the price is that good, go ahead. We’ll work out the money later.",
          credit: false,
          note: "The price might go up, but you still don’t know if you can afford it.",
        },
        {
          text: "Can we talk about this some other time?",
          credit: false,
          note: "Asking for time makes sense. Suggest when you’ll pick this up again so the decision doesn’t just hang there.",
        },
        {
          text: "Can we hold off until we’ve checked the cancellation policy and the total together?",
          credit: true,
          note: "Checking together is another way to slow down. You’re clear about what you need before booking.",
        },
      ],
    },
    {
      scene:
        "You’ve checked the numbers. You could afford a weekend nearby, but the original trip would leave you short on rent.",
      prompt: "So, what do you think? Should we book it?",
      kind: "speech",
      replies: [
        {
          text: "We can’t cover that and rent. How about a weekend closer to home?",
          credit: true,
          note: "You explained the limit and offered a trip you could afford.",
        },
        {
          text: "Maybe we should forget about a vacation this year.",
          credit: false,
          note: "One expensive trip rules out this deal. You still have other options.",
        },
        {
          text: "I’m still on the fence. What do you want to do?",
          credit: false,
          note: "You already know what the trip would cost you. Share that information before asking for their view.",
        },
        {
          text: "I don’t want to risk missing rent. Let’s pass on this one and save for the next deal.",
          credit: true,
          note: "You’re clear about why you’re passing. You can decide on another trip later.",
        },
      ],
    },
  ],
  [
    "Fogging",
    "Acknowledge what’s true in a criticism.",
    "When a criticism mixes a fair point with a dig, answer the fair point. You can admit you forgot something without agreeing that you’re unreliable.",
    {
      scene:
        "You got home without the groceries you promised to pick up. The store is still open.",
      prompt: "You forgot the groceries again. I can never count on you.",
      kind: "speech",
      replies: [
        {
          text: "I did forget. I’m sorry. I’ll head back now.",
          credit: true,
          note: "You owned the missed errand and offered to fix it.",
        },
        {
          text: "I know. I’m hopeless at keeping track of things.",
          credit: false,
          note: "You forgot an errand. Calling yourself hopeless accepts a much bigger claim.",
        },
        {
          text: "I picked them up three times last week. Doesn’t that count?",
          credit: false,
          note: "The errands you remembered don’t solve tonight’s problem.",
        },
        {
          text: "You’re right about the groceries. What do we still need for dinner?",
          credit: true,
          note: "You acknowledged the mistake and moved on to what you can do now.",
        },
      ],
    },
    {
      scene:
        "You’re getting ready to head back out. Your partner is still frustrated.",
      prompt: "Why do I always have to remind you?",
      kind: "speech",
      replies: [
        {
          text: "A reminder would’ve helped today. I’ll put one in my phone next time.",
          credit: true,
          note: "You found a way to remember next time without getting stuck on “always.”",
        },
        {
          text: "When was the last time you actually had to remind me?",
          credit: false,
          note: "Arguing over how often this happens can keep you both stuck.",
        },
        {
          text: "Just text me before I leave work from now on.",
          credit: false,
          note: "This makes your partner responsible for remembering your errand.",
        },
        {
          text: "You shouldn’t have had to remind me today. I said I’d do it.",
          credit: true,
          note: "You can own today’s mistake without agreeing it happens every time.",
        },
      ],
    },
  ],
  [
    "Frame control",
    "Spot a false choice.",
    "Sometimes a conversation about plans turns into a test of how much you care. You can take the feeling seriously and bring the conversation back to the decision you’re actually making.",
    {
      scene:
        "You’ve had plans with a friend for weeks. Your partner wants you to cancel so you can spend tonight together.",
      prompt: "If you really cared about me, you’d stay home tonight.",
      kind: "speech",
      replies: [
        {
          text: "I love you. I’m still going tonight. Could we plan an evening just for us?",
          credit: true,
          note: "You can reassure your partner and keep a promise to your friend.",
        },
        {
          text: "I don’t want you to doubt how I feel. I’ll tell Sam I can’t make it.",
          credit: false,
          note: "Canceling to prove you care makes tonight a test of the whole relationship.",
        },
        {
          text: "If you cared about me, you wouldn’t ask me to cancel.",
          credit: false,
          note: "Turning the accusation around leaves both of you trying to prove you care.",
        },
        {
          text: "I know we haven’t had much time together. I want to keep my plans and find a night for us too.",
          credit: true,
          note: "You heard the wish for time together and kept tonight’s plans separate.",
        },
      ],
    },
    {
      scene: "You’re free on Sunday and would like to spend it together.",
      prompt: "So you’re choosing your friends over me?",
      kind: "speech",
      replies: [
        {
          text: "I’m keeping one plan I made weeks ago. Can we spend Sunday together?",
          credit: true,
          note: "You returned to the schedule and offered a real plan.",
        },
        {
          text: "You come first, obviously. I’ll make it up to Sam.",
          credit: false,
          note: "You can love your partner without canceling a commitment.",
        },
        {
          text: "How many evenings did we spend together last month compared with Sam?",
          credit: false,
          note: "Counting evenings keeps the conversation about who matters more.",
        },
        {
          text: "I don’t want to rank people. I’d like to have Sunday with you if you’re free.",
          credit: true,
          note: "You declined the comparison and suggested time together.",
        },
      ],
    },
  ],
  [
    "Broken record",
    "Stick to your answer when someone asks again.",
    "Pick a short sentence you can repeat calmly. You can acknowledge what the other person wants without adding another excuse each time. If you feel threatened, focus on getting somewhere safe.",
    {
      scene:
        "You start work at six in the morning. You’ve already said you’re leaving the party at ten.",
      prompt: "Come on, can’t you stay another hour?",
      kind: "speech",
      replies: [
        {
          text: "I’m heading home at ten. I need the sleep.",
          credit: true,
          note: "You repeated the plan and gave a short reason.",
        },
        {
          text: "Maybe. Let’s see who’s still here at ten.",
          credit: false,
          note: "A maybe sounds like you’re still deciding.",
        },
        {
          text: "I’ll stay if you promise we’ll leave right after the next song.",
          credit: false,
          note: "You’ve changed your plan even though the early start hasn’t changed.",
        },
        {
          text: "I’m having a good time too. I’m still leaving at ten.",
          credit: true,
          note: "You can enjoy the party and stick to the time you set.",
        },
      ],
    },
    {
      scene: "It’s ten. You’ve got your coat on and you’re ready to go.",
      prompt: "Everyone’s asking you to stay. Just a little longer?",
      kind: "speech",
      replies: [
        {
          text: "I’m glad I came. I’m heading out now.",
          credit: true,
          note: "You kept it friendly and followed through.",
        },
        {
          text: "Who else wants me to stay?",
          credit: false,
          note: "Finding out who wants you to stay invites another round of persuasion.",
        },
        {
          text: "Okay, fifteen minutes. Then I’m really going.",
          credit: false,
          note: "If you still want to leave, another deadline just puts off the same decision.",
        },
        {
          text: "I’m leaving now. Do you want a ride, or are you staying?",
          credit: true,
          note: "You kept your plan and gave your partner a choice about getting home.",
        },
      ],
    },
  ],
  [
    "A clear no",
    "Turn down a request without making excuses.",
    "If you already know your answer, say it plainly. A reason can help, but you don’t need an airtight case. Offer an alternative only if you’re willing to follow through.",
    {
      scene:
        "Tomorrow is your only morning off. Your partner volunteered you for the airport run without asking. You need the rest.",
      prompt:
        "I told my folks you’d pick them up at seven. That’s okay, right?",
      kind: "speech",
      replies: [
        {
          text: "I can’t do the airport run tomorrow. Please check with me before offering next time.",
          credit: true,
          note: "You gave a clear answer and explained what you want to happen next time.",
        },
        {
          text: "I can do it this time, but you’ll have to cover for me next weekend.",
          credit: false,
          note: "Trading favors still commits you to a drive you don’t want to make.",
        },
        {
          text: "I’ll see how I feel in the morning. I’m pretty tired now.",
          credit: false,
          note: "Waiting until morning leaves everyone unsure about the ride.",
        },
        {
          text: "No, I need that morning to rest. Could you let them know tonight?",
          credit: true,
          note: "Your partner knows your answer and has time to make another plan.",
        },
      ],
    },
    {
      scene:
        "You know a reliable taxi company. You’re happy to share the number, but you don’t want to organize the ride.",
      prompt: "How are they supposed to get here, then?",
      kind: "speech",
      replies: [
        {
          text: "I can send you the taxi number. Can you arrange the ride?",
          credit: true,
          note: "Sharing a number is a useful offer that keeps the booking with your partner.",
        },
        {
          text: "I’ll just book them a cab. What time does the flight land?",
          credit: false,
          note: "Booking the cab yourself takes on the job you meant to decline.",
        },
        {
          text: "I’ll see who else is free that morning.",
          credit: false,
          note: "Looking for another driver still makes you responsible for the ride.",
        },
        {
          text: "Could you sort it out with them tonight? I’m going to leave the arrangements to you.",
          credit: true,
          note: "It’s fine to leave the arrangements with the person who made the offer.",
        },
      ],
    },
  ],
  [
    "Hidden bargains",
    "Ask for what you hoped they’d notice.",
    "Before you do a favor, ask yourself whether you’d still want to do it if you got nothing back. If you’re hoping for something in return, talk about that openly.",
    {
      scene: "You cooked all week hoping your partner would plan a date.",
      prompt: "What’s wrong? You seem annoyed.",
      kind: "speech",
      replies: [
        {
          text: "I was hoping you’d plan a night out for us. Would you be up for that?",
          credit: true,
          note: "Now your partner knows you’d like them to plan a date and can answer you directly.",
        },
        {
          text: "I’ve cooked every night this week. I was hoping you’d notice.",
          credit: false,
          note: "You’re telling them about the cooking, but they still don’t know you’d like a date.",
        },
        {
          text: "Nothing. I guess we’ll order in for a while.",
          credit: false,
          note: "Ordering in might save you work, but it won’t tell your partner you miss going out.",
        },
      ],
    },
    {
      scene: "Your partner sounds surprised.",
      prompt: "I didn’t realize dinner came with strings.",
      kind: "speech",
      replies: [
        {
          text: "We never agreed to that. I should have asked directly.",
          credit: true,
          note: "You’ve made it clear that dinner didn’t come with a bill. Now you can talk about the date.",
        },
        {
          text: "It’s just common sense.",
          credit: false,
          note: "What seems obvious to you may be news to them.",
        },
        {
          text: "Forget I said anything.",
          credit: false,
          note: "Your wish still deserves a conversation.",
        },
      ],
    },
  ],
  [
    "Name your preference",
    "Say what you’d actually like.",
    "If you often say “whatever you want,” pause first. What would you pick if the choice were yours? Say that before you start looking for a compromise.",
    {
      scene: "You want a quiet birthday after a hard week.",
      prompt: "Let’s invite everyone over!",
      kind: "speech",
      replies: [
        {
          text: "I’d like a quiet dinner with just us.",
          credit: true,
          note: "Now you both know what would make the evening feel special to you.",
        },
        {
          text: "Whatever makes you happy.",
          credit: false,
          note: "Automatic agreement can hide disappointment.",
        },
        {
          text: "I thought you’d know I wouldn’t want a party.",
          credit: false,
          note: "They’re still guessing what you’d like to do instead.",
        },
      ],
    },
    {
      scene: "You like the idea of seeing friends later.",
      prompt: "But people want to celebrate with you.",
      kind: "speech",
      replies: [
        {
          text: "I’d like that next week. Can we keep Friday quiet?",
          credit: true,
          note: "You found space for both wishes.",
        },
        {
          text: "All right, invite them Friday.",
          credit: false,
          note: "Agree only if you’ve changed your mind.",
        },
        {
          text: "Can you tell them I’ve already got plans?",
          credit: false,
          note: "A clear preference needs no cover story.",
        },
      ],
    },
  ],
  [
    "Ask for specifics",
    "Ask what happened.",
    "If someone calls you distant or inconsiderate, ask when they felt that way. Listen for something specific you said or did.",
    {
      scene: "Your partner seems hurt after dinner.",
      prompt: "You were so distant.",
      kind: "speech",
      replies: [
        {
          text: "Was there a moment when you felt I wasn’t listening?",
          credit: true,
          note: "Curiosity makes the complaint easier to understand.",
        },
        {
          text: "I was sitting right there.",
          credit: false,
          note: "You were there, but your partner may have wanted your attention.",
        },
        {
          text: "That’s just how I am.",
          credit: false,
          note: "Calling it part of your personality ends the conversation before you know what happened.",
        },
      ],
    },
    {
      scene: "You remember checking messages.",
      prompt: "You looked at your phone while I was talking.",
      kind: "speech",
      replies: [
        {
          text: "I did. I’m sorry. I’ll put it away. Can we start again?",
          credit: true,
          note: "You addressed a specific behavior and offered to reconnect.",
        },
        {
          text: "It was only a minute.",
          credit: false,
          note: "Even a quick glance at your phone can interrupt a story.",
        },
        {
          text: "You’re on yours all day.",
          credit: false,
          note: "A counterexample avoids the original concern.",
        },
      ],
    },
  ],
  [
    "Protect your privacy",
    "Choose what you share.",
    "You can trust someone and still keep your messages private. If you feel safe, ask what’s worrying them. If your device is monitored, seek help from a safer device before changing settings.",
    {
      scene:
        "Your partner wants your phone passcode. You want to keep your messages private and feel safe saying so.",
      prompt: "Why can’t I just check your messages?",
      kind: "speech",
      replies: [
        {
          text: "I keep my messages private. What’s worrying you?",
          credit: true,
          note: "You set a limit and invited a conversation.",
        },
        {
          text: "I’ll show you mine if you show me yours.",
          credit: false,
          note: "Trading access can turn worry into mutual surveillance.",
        },
        {
          text: "Fine, just this once, so you trust me.",
          credit: false,
          note: "Sharing under pressure won’t necessarily resolve suspicion.",
        },
      ],
    },
    {
      scene: "The situation changes. You feel afraid.",
      prompt: "Give it to me or you’ll regret it.",
      kind: "action",
      replies: [
        {
          text: "Do what you need to stay safe, then reach out for help when you can.",
          credit: true,
          note: "A threat changes the goal. Do what helps you stay safe, even if that means complying in the moment.",
        },
        {
          text: "Stay and keep explaining why you need privacy until they agree.",
          credit: false,
          note: "Persistence can increase danger when someone is threatening you.",
        },
        {
          text: "Warn them you’ll tell everyone what they said.",
          credit: false,
          note: "A counterthreat may increase risk.",
        },
      ],
    },
  ],
  [
    "Own your part",
    "Apologize for what you did.",
    "Separate your behavior from someone else’s reaction. Apologize for what you did and name the change you will make.",
    {
      scene: "You were late and your partner called you names. It’s calm now.",
      prompt: "You made me yell.",
      kind: "speech",
      replies: [
        {
          text: "I’m sorry I was late. I’ll text next time. The name-calling hurt.",
          credit: true,
          note: "You apologized for being late. You can also say that being called names hurt.",
        },
        {
          text: "It’s all my fault.",
          credit: false,
          note: "You aren’t responsible for someone else’s insults.",
        },
        {
          text: "I did nothing wrong.",
          credit: false,
          note: "You can apologize for being late without taking the blame for the shouting.",
        },
      ],
    },
    {
      scene: "You want a plan for future delays.",
      prompt: "So what now?",
      kind: "speech",
      replies: [
        {
          text: "I’ll text if I’m running late. If we start calling each other names, I’ll take a break.",
          credit: true,
          note: "Both commitments are actions within your control.",
        },
        {
          text: "I need you to promise you won’t get upset next time.",
          credit: false,
          note: "Feelings belong to the person experiencing them.",
        },
        {
          text: "I guarantee I’ll never be late again.",
          credit: false,
          note: "Promise a realistic action you can repeat.",
        },
      ],
    },
  ],
  [
    "Choose the moment",
    "Find a time when you can both listen.",
    "A tough conversation is easier when you have privacy and time to listen. If now is a bad time, suggest a specific time to come back to it.",
    {
      scene:
        "You’re worried about how much you’ve spent this month. You’re both about to leave for work.",
      prompt: "Is something on your mind?",
      kind: "speech",
      replies: [
        {
          text: "Yes, our budget. Can we take twenty minutes after dinner?",
          credit: true,
          note: "You gave the topic a clear time and scope.",
        },
        {
          text: "Can we agree to stop spending until payday? I’ve got to run.",
          credit: false,
          note: "A rushed decision leaves little room for input.",
        },
        {
          text: "Nothing urgent. I’ll bring it up some other time.",
          credit: false,
          note: "Putting it off without a plan prolongs uncertainty.",
        },
      ],
    },
    {
      scene: "Dinner ends late.",
      prompt: "I’m exhausted. Tomorrow?",
      kind: "speech",
      replies: [
        {
          text: "Sure. Does nine tomorrow morning work for you?",
          credit: true,
          note: "You gave your partner time to rest and set a time to talk.",
        },
        {
          text: "It’ll only take twenty minutes. Can’t we do it now?",
          credit: false,
          note: "Twenty minutes can feel like a lot when you’re exhausted.",
        },
        {
          text: "I’ll handle the money myself.",
          credit: false,
          note: "A shared decision needs shared input.",
        },
      ],
    },
  ],
  [
    "Say less",
    "Keep one issue in focus.",
    "Decide what you want to communicate in one sentence. Say it and leave space for an answer. Silence can give someone time to think. Never use it to punish.",
    {
      scene:
        "Your Tuesday shift starts earlier now. You need help getting breakfast ready for the kids.",
      prompt: "What do you need from me?",
      kind: "speech",
      replies: [
        {
          text: "Could you handle breakfast on Tuesdays?",
          credit: true,
          note: "Your partner knows exactly which job and which morning you mean.",
        },
        {
          text: "There’s a lot I’d like to change about mornings.",
          credit: false,
          note: "A long list can bury the immediate request.",
        },
        {
          text: "I’d like you to take a bit more initiative in the mornings.",
          credit: false,
          note: "“More initiative” could mean a dozen things. Ask for the help you actually need.",
        },
      ],
    },
    {
      scene: "There’s a pause.",
      prompt: "Let me think.",
      kind: "action",
      replies: [
        {
          text: "Give them a moment to answer.",
          credit: true,
          note: "A pause is a normal part of deciding.",
        },
        {
          text: "Fill the silence by explaining your work schedule again.",
          credit: false,
          note: "Extra reasons may feel like pressure.",
        },
        {
          text: "Take back the request so they don’t feel put on the spot.",
          credit: false,
          note: "Waiting can be uncomfortable without meaning rejection.",
        },
      ],
    },
  ],
  [
    "Take initiative",
    "Offer a plan with room for input.",
    "Suggest something you’d enjoy together and offer to handle part of the planning. Give your partner room to suggest a change or say no.",
    {
      scene: "You’ve both been missing time together.",
      prompt: "I wish we went out more.",
      kind: "speech",
      replies: [
        {
          text: "How about a walk and tacos Friday? I can arrange a sitter.",
          credit: true,
          note: "A specific offer shares the planning load.",
        },
        {
          text: "Just tell me what to do.",
          credit: false,
          note: "Your partner still has to come up with the whole plan.",
        },
        {
          text: "I booked a weekend away for us. You can move your plans, right?",
          credit: false,
          note: "A surprise can be fun, but check before asking someone to cancel their plans.",
        },
      ],
    },
    {
      scene: "Friday won’t work.",
      prompt: "I have a work dinner then.",
      kind: "speech",
      replies: [
        {
          text: "How about Saturday? I can see if the sitter’s free.",
          credit: true,
          note: "You’re still doing your share of the planning and leaving Friday free.",
        },
        {
          text: "Okay, let me know when you’ve figured out a plan.",
          credit: false,
          note: "A scheduling issue doesn’t require giving up.",
        },
        {
          text: "Could you leave the dinner early? I was counting on Friday.",
          credit: false,
          note: "A date invitation should be easy to decline.",
        },
      ],
    },
  ],
  [
    "Mutual desire",
    "Talk about closeness openly.",
    "Say what you’d like and ask how the other person feels. Either of you can change your mind at any time. Nobody owes physical affection in exchange for a favor.",
    {
      scene: "You want affection but aren’t sure how your partner feels.",
      prompt: "It’s been a long day.",
      kind: "speech",
      replies: [
        {
          text: "I’d like to cuddle. Would that feel good tonight?",
          credit: true,
          note: "A clear question makes room for a genuine answer.",
        },
        {
          text: "After cooking all evening, I think I’ve earned a cuddle.",
          credit: false,
          note: "Making dinner doesn’t mean someone owes you affection.",
        },
        {
          text: "Come here. I know a kiss will make you feel better.",
          credit: false,
          note: "If you’re unsure, check first.",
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
          note: "Accepting a no supports trust and mutual choice.",
        },
        {
          text: "Just five minutes?",
          credit: false,
          note: "Bargaining adds pressure after an answer.",
        },
        {
          text: "I was hoping you’d make time for me after I made dinner.",
          credit: false,
          note: "Bringing up dinner puts pressure on someone who’s already said no.",
        },
      ],
    },
  ],
  [
    "Reset the pattern",
    "Revisit an agreement when things change.",
    "Start with what you agreed to. Ask what’s changed, then decide whether you want to make an exception. If you’re afraid of what happens when you disagree, seek support when it’s safe.",
    {
      scene: "You agreed to alternate weekends with your families.",
      prompt:
        "I thought I could count on you to come to my parents’ place again.",
      kind: "speech",
      replies: [
        {
          text: "I thought we were seeing my family this weekend. Did something come up?",
          credit: true,
          note: "You checked the plan and gave your partner a chance to explain.",
        },
        {
          text: "Of course you can count on me. I’ll cancel with my parents.",
          credit: false,
          note: "You’ve changed your plans before you know why it matters this weekend.",
        },
        {
          text: "Your parents always expect us to drop everything.",
          credit: false,
          note: "Blaming the family shifts attention away from the plan.",
        },
      ],
    },
    {
      scene: "There’s a new reason to reconsider.",
      prompt: "My dad has surgery Monday. I’m worried.",
      kind: "speech",
      replies: [
        {
          text: "I understand. Let’s visit him Saturday and see my family Sunday if they’re free.",
          credit: true,
          note: "You took the surgery seriously and found a way to see both families.",
        },
        {
          text: "We said we’d take turns. I’d rather stick to that and just call him.",
          credit: false,
          note: "Keeping your plans is an option. Acknowledge the worry and check what support would help first.",
        },
        {
          text: "Okay, but you owe me the next two weekends.",
          credit: false,
          note: "Keeping score can make it harder to talk about what your partner needs right now.",
        },
      ],
    },
  ],
];
