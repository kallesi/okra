import { lessons } from "./lessons.ts";
import { drills } from "./drills.ts";
export const patterns = [
  [
    "Pressure to decide",
    "Give me ten minutes to think. I’ll come find you when I’m ready.",
    "I know you’d like an answer now. I need those ten minutes.",
    "now hurry answer immediately decide tonight urgent right deadline rush quickly",
  ],
  [
    "Personal attacks",
    "Can we talk about what happened without calling each other names?",
    "I’m going to take a break. We can try again when we’ve both cooled down.",
    "always never useless stupid lazy idiot worthless loser dumb failure hopeless insult selfish",
  ],
  [
    "Guilt trip",
    "I care about you. I still need to decide what works for me.",
    "What are you hoping I’ll do differently?",
    "loved love cared care prove real partner choose choosing selfish if trust would",
  ],
  [
    "Repeated pressure",
    "I already gave you my answer. It’s still no.",
    "I’m going to step away from this conversation now.",
    "again asked repeated keeps begging please just once more push pushing",
  ],
  [
    "Unwanted request",
    "No, that doesn’t work for me.",
    "I know that’s disappointing. I still can’t do it.",
    "favor request lend borrow money can could decline refuse no",
  ],
  [
    "Keeping score",
    "I appreciate what you did for me. I didn’t realize you wanted something in return.",
    "What do you need from me right now?",
    "owe owed after everything favor debt done paid sacrifice thanks grateful",
  ],
  [
    "Giving in",
    "Can I tell you what I’d like before we decide?",
    "Let’s look for something we can both agree to.",
    "whatever prefer choice decide opinion agree give want wish",
  ],
  [
    "Vague accusations",
    "Was there something I said or did that bothered you?",
    "Could you give me an example? I want to understand.",
    "accusation distant inconsiderate controlling rude mean disrespectful disrespect specific",
  ],
  [
    "Privacy pressure",
    "I’m keeping that private. What’s worrying you?",
    "I’m happy to talk. I’m keeping my password to myself.",
    "phone messages password passcode pin location tracker tracking spying privacy private check email texts show hide hiding",
  ],
  [
    "Blame",
    "I’m willing to talk about my part in this. Can we take it one thing at a time?",
    "Can we talk about what we each want to do differently next time?",
    "fault blame caused made yelled angry angry apologize sorry blamed",
  ],
  [
    "Bad timing",
    "This matters. Let’s talk privately after dinner.",
    "Would tomorrow morning work better?",
    "public tired exhausted late bed sleep work timing time",
  ],
  [
    "Going in circles",
    "Let’s pick one issue to settle first.",
    "What’s the one thing we need to decide today?",
    "circles topics issues endless argue argument arguing talking explaining rambling",
  ],
  [
    "Uneven effort",
    "I can start on this today. Is there a part you’d like to handle?",
    "Let’s agree on who does what before we start.",
    "effort planning help initiative plan handle chores organize",
  ],
  [
    "Physical pressure",
    "I don’t want that. Stop.",
    "I’m done discussing it. I need space.",
    "sex intimacy physical touch kiss cuddle body bed consent sexual pressure intimate",
  ],
  [
    "Changing agreements",
    "I thought we’d agreed on something else. Did something change?",
    "Can we go back over the plan and see what still works for both of us?",
    "agreement deal agreed promised changed promise rules fairness fair",
  ],
];
export const safety =
  "If you feel unsafe, skip the script. You don’t owe anyone a confrontation. Move somewhere safer if possible. In immediate danger, contact local emergency services if safe. Reach a trusted person or a local domestic abuse service from a safer device if you suspect monitoring.";
// Local nearest-neighbor text model. Weight rare terms more than common ones.
function words(t: string) {
  return [...new Set(t.toLowerCase().match(/[a-z]{3,}/g) || [])].filter(
    (w) =>
      !"the and that this you are your for with can have but was don what out"
        .split(" ")
        .includes(w),
  );
}
export function matchText(t: string) {
  const docs = patterns.flatMap((p, i) =>
    [p[3], lessons[i][3].prompt, ...drills[i].map((r) => r[0].prompt)].map(
      (line) => [i, words(line)] as const,
    ),
  );
  const freq = new Map<string, number>();
  for (const [, v] of docs)
    for (const w of v) freq.set(w, (freq.get(w) || 0) + 1);
  const terms = words(t),
    scores = patterns.map(() => 0);
  for (const [i, v] of docs) {
    let sum = 0;
    for (const w of v)
      if (terms.includes(w)) sum += Math.log(docs.length / freq.get(w)!);
    scores[i] = Math.max(scores[i], sum / Math.sqrt(v.length));
  }
  return Math.max(...scores) > 1 ? scores.indexOf(Math.max(...scores)) : -1;
}
export const danger =
  /\b(hit|hurt|kill|beat|threat\w*|punch\w*|afraid|scared|weapon|gun|knife|regret|blocked|blocking|trapped|force\w*|rape\w*|danger\w*|unsafe|violent|chok\w*|strang\w*|suicid\w*|stalk\w*|track\w*)\b|won.t let me|or else|can.t leave/i;
