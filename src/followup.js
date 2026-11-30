/* Turns the agent's follow-up notes into words for the client's email.
   "send them a debt payoff plan and get their policy info"
     -> me:  "I will send you a debt payoff plan."
        you: "Your plan info"
   Rules only (the app has no server). Anything it cannot read stays close to how it was typed,
   with them/his/her turned into you/your and Bad Words swapped. The agent still reads it before Send. */
(function (root) {
  const SWAP = [
    [/\bpolicies\b/gi, 'plans'], [/\bpolicy\b/gi, 'plan'], [/\bpremiums\b/gi, 'monthly costs'], [/\bpremium\b/gi, 'monthly cost'],
    [/\bupline\b/gi, 'mentor'], [/\bside hustle\b/gi, 'business'],
    [/\b401\s?k\b/gi, '401(k)'], [/\b403\s?b\b/gi, '403(b)'], [/\binfo\b/gi, 'information'],
  ];
  const words = (s) => SWAP.reduce((t, [re, w]) => t.replace(re, (m) => (m[0] === m[0].toUpperCase() && w[0] !== w[0].toUpperCase() ? w[0].toUpperCase() + w.slice(1) : w)), s);
  // them/him -> you, their/his -> your, her -> your before a word, you at the end
  const you = (s) => s
    .replace(/\b(them|him)\b/gi, 'you')
    .replace(/\b(their|his)\b/gi, 'your')
    .replace(/\bher\b(?=\s+[a-z0-9(])/gi, 'your').replace(/\bher\b/gi, 'you')
    .replace(/\b(they|he|she)\s+(is|are|was|were|has|have)\b/gi, (m, a, v) => 'you ' + ({ is: 'are', was: 'were', has: 'have' }[v.toLowerCase()] || v.toLowerCase()))
    .replace(/\b(they|he|she)\b/gi, 'you');
  const DAYS = /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi;
  const tidy = (s) => words(you(s)).replace(DAYS, (d) => d[0].toUpperCase() + d.slice(1).toLowerCase()).replace(/\s+/g, ' ').replace(/[\s.;,]+$/, '').trim();
  // "send you illustration" reads wrong: add "the" unless it already starts with a, the, your, a number...
  const DET = /^(a|an|the|your|my|our|this|that|these|those|some|any|all|more|each|both|every|another|other|[0-9$])\b/i;
  const the = (x) => (!x || DET.test(x) || /^[0-9$]/.test(x) ? x : 'the ' + x);
  const when = (x) => (x && /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/.test(x) ? 'on ' + x : x);
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const VERB = '(?:send|email|e-mail|mail|forward|share|text|call|look into|check on|check into|research|review|run|put together|build|prepare|follow up|get back|set up|schedule|find|pull|get|grab|collect|need|ask|have)';
  const ME = [
    [/^(?:send|mail|forward)\s+(?:them|him|her)\s+(.+)$/i, (x) => `I will send you ${the(x)}.`],
    [/^(?:send|mail|forward)\s+(.+?)(?:\s+to\s+(?:them|him|her))?$/i, (x) => `I will send you ${the(x)}.`],
    [/^e-?mail\s+(?:them|him|her)\s+(.+)$/i, (x) => `I will email you ${the(x)}.`],
    [/^e-?mail\s+(.+?)(?:\s+to\s+(?:them|him|her))?$/i, (x) => `I will email you ${the(x)}.`],
    [/^share\s+(.+?)(?:\s+with\s+(?:them|him|her))?$/i, (x) => `I will share ${the(x)} with you.`],
    [/^(text|call)\s+(?:them|him|her)(?:\s+back)?(?:\s+(.+))?$/i, (x, v) => `I will ${v} you${x ? ' ' + when(x) : ''}.`, 2],
    [/^(look into|check on|check into|research|review|run|put together|build|prepare|find|pull)\s+(.+)$/i, (x, v) => `I will ${v.toLowerCase()} ${x}.`, 2],
    [/^(?:follow[- ]?up|f\/u)\s+(?:with\s+(?:them|him|her)\s+)?(?:on|about|re)?\s*(.+)$/i, (x) => `I will follow up on ${the(x)}.`],
    [/^get back to (?:them|him|her)(?:\s+(?:on|about)\s+(.+))?$/i, (x) => (x ? `I will get back to you on ${x}.` : 'I will get back to you.')],
    [/^(?:set up|schedule)\s+(.+)$/i, (x) => `I will set up ${x}.`],
  ];
  const YOU = [
    [/^(?:get|grab|collect|need)\s+(?:their|his|her)\s+(.+)$/i, (x) => `Your ${x}`],
    [/^(?:get|grab|collect|need)\s+(.+?)\s+from\s+(?:them|him|her)$/i, (x) => cap(x)],
    [/^ask\s+(?:them|him|her)?\s*(?:for|about)\s+(.+)$/i, (x) => cap(x)],
    [/^have\s+(?:them|him|her)\s+(.+)$/i, (x) => `Please ${x}`],
    [/^(?:they|he|she)\s+(?:need|needs|has|have|will|should|is going|are going)\s+to\s+(.+)$/i, (x) => `Please ${x}`],
  ];
  function one(clause) {
    const c = clause.replace(/^(?:i\s+(?:will|need to|have to|should|gotta)|need to|to|todo:?|to do:?)\s+/i, '').replace(/[\s.;,]+$/, '').trim();
    if (!c) return null;
    for (const [re, fn, grp] of ME) { const m = re.exec(c); if (m) { const v = grp ? m[1] : m[2]; const x = grp ? m[2] : m[1]; return { who: 'me', text: fn(x ? tidy(x) : x, v && v.toLowerCase ? v.toLowerCase() : v) }; } }
    for (const [re, fn] of YOU) { const m = re.exec(c); if (m) return { who: 'you', text: fn(tidy(m[1])) }; }
    return { who: 'me', text: cap(tidy(c)) + (/[.!?]$/.test(c) ? '' : '.') };
  }
  function rewrite(lines) {
    const me = [], yo = [], seen = new Set();
    for (const line of lines) {
      // "send them X and get their Y": two jobs when a new verb starts after "and" / "then" / ","
      const parts = line.split(new RegExp(`\\s*(?:,\\s*)?\\b(?:and|then|also|plus)\\s+(?=${VERB}\\b)|,\\s*(?=${VERB}\\b)`, 'i'));
      for (const p of parts) {
        const r = one(p); if (!r) continue;
        const k = r.text.toLowerCase(); if (seen.has(k)) continue; seen.add(k);
        (r.who === 'me' ? me : yo).push(r.text);
      }
    }
    return { me, you: yo };
  }
  root.FNAFollow = { rewrite };
  if (typeof module !== 'undefined') module.exports = { rewrite };
})(typeof window !== 'undefined' ? window : globalThis);
