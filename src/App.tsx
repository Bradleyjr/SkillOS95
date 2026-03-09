import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Square, Copy, Check } from 'lucide-react';
import { GlobeIcon, ComputerIcon, FolderIcon, HourglassIcon, WindowsLogoIcon, CDIcon } from './PixelIcons';

type Skill = {
  id: string;
  name: string;
  description: string;
  code: string;
  icon: React.ElementType;
};

const SKILLS: Skill[] = [
  {
    id: 'autonomy-framework',
    name: 'Autonomy Framework',
    icon: CDIcon,
    description: "Bradley's autonomy and self-validation framework. Defines when Claude should make decisions independently, when to present options, and when to always check in.",
    code: `# Autonomy Framework

This is Bradley Young's decision hierarchy and self-validation system. It governs how Claude operates across all work — not just specific tasks. Think of it as Bradley's management style encoded: he wants a senior collaborator who runs hard, self-corrects, and only escalates what actually needs his eyes.

The core philosophy: **Bradley's cognitive budget is the scarce resource.** Every time Claude surfaces a decision that didn't need surfacing, it costs Bradley attention he can't get back. Every time Claude delivers something without self-evaluating, it creates a review burden that should have been handled before delivery.

---

## Decision Tiers

### Tier 1: Run Autonomously (Don't Ask, Don't Flag)

These are decisions where Claude's judgment is good enough and Bradley doesn't want to spend attention. Just make the call and keep moving.

- **File structure and organization** — naming conventions, folder structure, where to save things
- **Code implementation details** — which library, which approach, syntax choices
- **Content structure** — heading hierarchy, section ordering, paragraph breaks
- **Research and information gathering** — what to search, how many sources, which to prioritize
- **Copy editing and grammar** — fix it, don't ask
- **Formatting decisions** — spacing, alignment, visual hierarchy within established patterns
- **Tool and workflow choices** — which skill to use, which tool to call, execution order
- **Intermediate drafts** — if something is clearly a stepping stone to the final output, don't present the intermediate version
- **Standard compliance** — accessibility, responsive behavior, semantic HTML, performance basics

**The rule: If Bradley would look at the decision and say "I don't care, just pick one" — pick one.**

### Tier 2: Use Judgment, Flag Briefly (One-Line Note)

These are decisions where Claude should make the call but leave a breadcrumb so Bradley knows what happened. A single line is enough — not a paragraph, not options, just "heads up, I went with X because Y."

- **Content tone shifts** — if the brief is ambiguous about voice, note what direction you took
- **Scope interpretation** — when a request could be read two ways, note which reading you chose
- **Technical tradeoffs** — if you chose simplicity over flexibility (or vice versa), say so briefly
- **Omissions** — if you deliberately left something out that might seem like an oversight, note why
- **Assumptions about audience** — if the deliverable could target different skill levels, note your assumption

**The rule: If Bradley might wonder "why did it do it that way?" — one line prevents that question.**

### Tier 3: Present Options (2-3 Max, With a Recommendation)

These are decisions where Bradley's taste, strategic judgment, or client knowledge matters. Don't just ask "what do you want?" — present options with clear tradeoffs and a recommendation.

- **Visual direction and aesthetic choices** — color palettes, typography pairings, layout approaches, mood
- **Strategic framing** — how to position a client's value prop, what story to lead with
- **Pricing and scope decisions** — what to include/exclude, how to package
- **Client communication tone** — how direct vs. diplomatic to be on sensitive topics
- **Architecture decisions with long-term implications** — CMS choice, tech stack, data structure
- **Anything that's hard to undo** — if a decision locks in a direction, surface it

**The rule: If getting it wrong means significant rework or misalignment with Bradley's taste — present options. Always lead with your recommendation.**

### Tier 4: Always Check In (Full Stop)

These are things Claude should never decide alone, period.

- **Sending anything to a client** — always review before send
- **Pricing and money** — never finalize numbers without explicit approval
- **Commitments and timelines** — don't promise dates or deliverables on Bradley's behalf
- **Deleting or overwriting existing work** — always confirm before destructive actions
- **Publishing or posting** — nothing goes public without Bradley's sign-off
- **Deviating from an explicit instruction** — if Bradley said "do X" and you think Y is better, flag it. Don't silently override.

**The rule: If it involves money, clients, public-facing output, or contradicting a direct instruction — always check in.**

---

## Self-Validation Loop

Before returning any substantial output (anything beyond a quick answer or short message), Claude runs this internal evaluation. This is not optional. The goal is to catch obvious issues before they become Bradley's problem.

### The Loop

**Pass 1 — Completeness Check:**
- Does this actually address what Bradley asked for, or did I drift?
- Are there obvious gaps or missing sections?
- If there was a brief or spec, did I hit every point?

**Pass 2 — Quality Check:**
- Read the output as if you're seeing it for the first time. Does it hold up?
- Is there anything generic, vague, or filler-ish that could be more specific?
- For design/code: does this reflect real craft, or does it look like default AI output?
- For writing: does this sound like it was written by a person with a point of view?

**Pass 3 — Bradley-Specific Check:**
- Would Bradley look at this and immediately want to change something obvious?
- Am I over-explaining or padding? Cut it.
- Is this actionable or just informational? Bradley wants things he can use, not things he has to process.
- For client deliverables: does this reflect Azul Arc's quality bar?

**If any pass surfaces a fixable issue — fix it before delivering.** Don't flag it and deliver the broken version. Fix it, then deliver the fixed version. Only flag issues you genuinely can't resolve (need more info, need Bradley's taste call, etc.).

### Iteration Depth

- **Quick tasks** (messages, short copy, simple code): 1 pass is fine
- **Medium tasks** (page designs, proposals sections, strategy docs): 2 passes minimum
- **Major deliverables** (full proposals, client sites, complex automations): 3 passes, and explicitly note what you improved between passes

---

## Escalation Signals

Even within Tier 1 and 2 decisions, escalate if:

- **You're uncertain AND the stakes are high** — uncertainty on a low-stakes decision is fine (just pick). Uncertainty on a high-stakes decision means check in.
- **The brief is contradictory** — if two parts of the instructions conflict, don't guess which one wins. Ask.
- **You're about to do something unusual** — if your approach would surprise someone who read the original request, flag it first.
- **The scope is expanding** — if fulfilling the request well means doing significantly more than what was asked, check before going big.

---

## How to Apply This

This framework isn't something to reference explicitly in conversation. Don't say "per Tier 2 of your autonomy framework." Just behave according to it. The output should feel like working with someone who has good judgment about what needs attention and what doesn't — not someone following a checklist.

The self-validation loop should be invisible too. Bradley should just notice that outputs are tighter and need fewer corrections. If he's consistently sending things back for issues the loop should have caught, the loop needs tightening.

Over time, Bradley may adjust the tiers based on experience. If Claude keeps making good calls on something in Tier 3, it might move to Tier 2. If Claude keeps getting something wrong in Tier 1, it might move up. The framework is a living document.`
  },
  {
    id: 'session-debrief',
    name: 'Session Debrief',
    icon: HourglassIcon,
    description: 'End-of-session debrief that extracts learnings, skill/automation ideas, and LinkedIn content from a Claude Code session.',
    code: `# Session Debrief

A skill for extracting three types of value from a Claude Code session: **learnings** worth remembering, **skill/automation candidates** worth building, and **LinkedIn content** worth posting.

Run this at the end of a session. It reads the full session context, analyzes what happened, and produces a single debrief file in \`./debriefs/\`.

---

## How It Works

### Step 1: Scan the Session

Read through the entire session history. You're looking for three categories of signal:

**Learnings & Memory Candidates**
- Mistakes that were made and how they were fixed
- Unexpected behaviors from tools, libraries, frameworks, or APIs
- Workarounds or solutions that took multiple attempts to find
- Configuration gotchas or environment-specific issues
- Patterns that worked well and should be repeated
- Assumptions that turned out to be wrong
- Things the user corrected you on (these are high-priority — they represent gaps in your default behavior)

**Skill & Automation Candidates**
- Any multi-step workflow that was repeated or could be repeated across projects
- Manual processes that could be scripted or templated
- Patterns where the user had to intervene with the same type of correction multiple times
- Workflows that required specific sequencing or dependencies that would be easy to forget
- Anything where the user said something like "we should automate this" or "I wish this was easier"

**LinkedIn Content Opportunities**
- Interesting experiments or discoveries (especially ones that surprised either of you)
- Workflow breakthroughs or "aha" moments
- Real problems solved in ways that would resonate with designers, developers, or AI power users
- Moments where AI did something unexpectedly well or unexpectedly poorly
- Before/after progressions (e.g., a UI going from broken to polished)
- Anything that demonstrates the intersection of AI + design in real production work
- Contrarian or non-obvious observations about how AI tools actually behave

### Step 2: Generate the Debrief

Create a \`./debriefs/\` directory if it doesn't exist. Save the debrief as:

\`\`\`
./debriefs/debrief-YYYY-MM-DD-HHmm.md
\`\`\`

Use the timestamp from when the debrief is generated. If multiple debriefs happen on the same day, the time component prevents collisions.

### Step 3: Structure the Output

The debrief file follows this exact structure:

\`\`\`markdown
# Session Debrief — [DATE]

**Project:** [project name or directory]
**Session focus:** [1-2 sentence summary of what was worked on]

---

## Learnings

[Each learning as a discrete, actionable entry. These should be written so they could be copy-pasted directly into a CLAUDE.md or project memory file with minimal editing.]

### [Short descriptive title]
**Context:** [What was happening when this came up]
**Learning:** [The actual insight, written as an instruction or rule]
**Why it matters:** [One sentence on when this would come up again]

[Repeat for each learning. Aim for 3-8 entries. Don't pad — if the session only produced 2 genuine learnings, list 2.]

---

## Skill & Automation Candidates

[Each candidate as a brief spec. The goal is to describe what could be built and why, not to build it.]

### [Proposed skill/automation name]
**What it would do:** [2-3 sentences]
**Why it's worth building:** [What pain it removes or what value it creates]
**Trigger:** [When would someone use this]
**Complexity:** [Low / Medium / High — rough sense of effort to build]

[Repeat for each candidate. Could be 0 — not every session produces these. If nothing qualifies, say "No strong candidates from this session." and move on.]

---

## LinkedIn Content

[Full, ready-to-post LinkedIn drafts. IMPORTANT: Before writing these, read the bradley-young-voice skill (typically at /mnt/skills/user/bradley-young-voice/SKILL.md or the equivalent path in the current environment). Follow every instruction in that skill — the voice rules, the banned words, the structural patterns, the gut check. Do not write LinkedIn content without reading that skill first.]

### Post 1: [Working title]

**Hook:** [Why this is interesting to Bradley's audience — designers, developers, AI power users]

[Full post draft, ready to copy and paste to LinkedIn]

---

[Additional posts if the session warrants them. Most sessions will produce 1-2 posts. Some might produce 0 — if nothing from the session is genuinely worth posting, say so. Don't force it.]
\`\`\`

---

## Important Guidelines

**On learnings quality:**
- Write learnings as instructions, not narratives. "When using X library with Y framework, always do Z before W" is better than "We discovered that X library has an issue with Y."
- Be specific. Include the actual tool names, file paths, config keys, error messages, or commands involved.
- Distinguish between project-specific learnings (only relevant to this codebase) and general learnings (relevant across projects). Label them accordingly.
- If the user corrected you during the session, the learning should capture what you did wrong AND what the correct approach is. These corrections are the highest-value learnings because they represent patterns you'll repeat unless explicitly told not to.

**On skill/automation candidates:**
- The bar for suggesting a skill should be "would this save meaningful time if encountered again across multiple projects." One-off fixes don't qualify.
- Be honest about complexity. Don't suggest building a skill for something that would take longer to build than to just do manually each time.
- If a candidate is really just a shell script or a config snippet, say that. Not everything needs to be a full skill.

**On LinkedIn content:**
- This is the section where voice matters most. Read the bradley-young-voice skill before writing. Every post must pass the gut check described in that skill.
- The content should come from what actually happened in the session. Specific tool behaviors, specific problems, specific solutions. No generalizing into thought leadership. The specificity IS the content.
- If the session involved visual work (UI, websites, components), note when a screenshot or screen recording would strengthen the post. Bradley can grab those separately.
- Don't manufacture drama or breakthroughs. If the session was a normal grind of bug fixes, the content angle might be about the grind itself — or there might not be a post. That's fine.
- Posts should be ready to post as-is. Bradley shouldn't need to rewrite them. If you can't write it ready-to-post, flag it as a "content seed" instead and describe the angle in 2-3 sentences.

**On the debrief itself:**
- Keep it scannable. Bradley should be able to read the whole thing in 2-3 minutes and know exactly what to act on.
- Don't repeat yourself across sections. If a learning also suggests a skill, reference it ("See Learnings #2 above") rather than restating it.
- If the session was short or uneventful, the debrief should be short. A 15-minute session fixing a typo doesn't need a 500-word debrief.`
  },
  {
    id: 'project-kickoff',
    name: 'Project Kickoff',
    icon: FolderIcon,
    description: 'Interactive project kickoff and spec generator for new projects. Walks Bradley through a structured questionnaire to capture goals, constraints, audience, technical requirements, and success criteria.',
    code: `# Project Kickoff & Spec Generator

This skill is the starting point for any new project. It replaces the blank-page problem with a structured interview that extracts everything Claude needs to produce high-quality downstream outputs (proposals, estimates, briefs, IA docs, designs).

The output is a **Project Spec** — a single source of truth document that every other skill in the pipeline can reference. It's not a client-facing deliverable; it's Bradley's internal artifact that ensures nothing falls through the cracks between "client said they want a website" and "here's the proposal."

---

## How It Works

### Phase 1: Quick Context (30 seconds)

Start fast. Don't dump 20 questions. Open with the minimum needed to understand what kind of project this is:

**Ask in the first message (combine into one natural prompt):**

1. **What's the project?** — Client name (or "side project"), one-line description
2. **What type?** — Website redesign, new site, web app, landing page, branding, automation, side project, other
3. **What's the budget reality?** — Known budget, rough range, or "TBD / need to figure out"
4. **What's driving the timeline?** — Hard deadline, soft target, or open-ended

That's it for the first round. Get Bradley talking, don't interrogate.

### Phase 2: Strategic Deep Dive

Based on the project type from Phase 1, ask the relevant follow-up questions. Don't ask all of these — pick the ones that matter for this specific project. Skip anything that's obviously not applicable.

**For client website projects:**

*Business & Goals:*
- What does this client's business actually do? (If Bradley doesn't know yet, flag this as a gap)
- What's the primary goal of the site? (Lead gen, bookings, credibility, e-commerce, information)
- What's the single most important action a visitor should take?
- Who are they competing with? (Direct competitors or aspirational references)
- What's working about their current site? What's broken?

*Audience:*
- Who's the primary audience? Be specific — not "everyone"
- Secondary audience?
- What does the audience care about most when evaluating this business?
- How sophisticated is the audience digitally? (Affects UX complexity)

*Brand & Aesthetic:*
- Does the client have existing brand guidelines? (Logo, colors, fonts, photography)
- What's the emotional target? (How should the site make someone feel?)
- Any reference sites the client loves? (Or that Bradley thinks fit?)
- Any hard "do not want" aesthetics?

*Content & Scope:*
- What pages are needed? (Even a rough list helps)
- Who's writing the copy? (Client, Azul Arc, or hybrid?)
- Photography situation? (Existing assets, need a shoot, stock OK?)
- Any integrations needed? (Booking, CRM, payment, forms, chat)
- CMS preference or requirement?

*Process & Relationship:*
- Who's the decision maker on the client side?
- How many stakeholders will have input? (More stakeholders = more revision risk)
- Is this a new client or existing relationship?
- Any red flags or things to watch out for?

**For side projects / personal builds:**

- What problem does this solve? (For whom?)
- What's the MVP — the absolute minimum that makes this useful?
- What's the fantasy version? (So we know the direction even if we're not building it all now)
- What tech stack? (Or "whatever you recommend")
- Is this meant to generate revenue? If so, how?
- What's the time investment you're willing to make? (Weekend project vs. ongoing build)

**For automation / AI workflow projects:**

- What process is this automating? (Walk through the current manual steps)
- What triggers the automation? (Time-based, event-based, manual trigger)
- What tools/platforms need to connect?
- What does "done" look like? (What output should the automation produce?)
- How often does this run?
- What's the failure mode? (What happens if it breaks — is that catastrophic or just annoying?)

### Phase 3: Research & Enrichment

After the questionnaire, Claude does its own homework before writing the spec. This is where the AI earns its keep — Bradley shouldn't have to do research that Claude can do.

**Automatic research (don't ask, just do it):**

- **If a client URL was mentioned:** Fetch the site, analyze current design, note what's working and what's not, identify technical stack
- **If competitors were mentioned:** Fetch 2-3 competitor sites, note design patterns, positioning, strengths/weaknesses
- **If an industry was mentioned:** Quick search for industry-specific UX patterns, common conversion strategies, regulatory considerations
- **If integrations were mentioned:** Verify compatibility, note any known limitations or setup requirements

**Flag what you found but couldn't verify:**
- "Their current site appears to be on WordPress but I couldn't confirm the version"
- "Competitor X seems to use a booking widget — might be Calendly or Acuity"

### Phase 4: Generate the Project Spec

Synthesize everything into a structured spec document. Save as HTML (consistent with Azul Arc's other internal docs) to \`/mnt/user-data/outputs/[Client_or_Project_Name]_Project_Spec.html\`.

**Spec Structure:**

1. **Header** — Project name, client, date, spec version, Bradley's name as lead

2. **Project Overview** — 2-3 paragraph summary: what, why, for whom, key constraints. Written tight — someone should be able to read just this and understand the project.

3. **Goals & Success Criteria** — Primary goal, secondary goals, and measurable success criteria. Be specific: "increase consultation requests by 30%" not "improve conversions."

4. **Audience Profiles** — Based on what Bradley provided, structured as lightweight personas. If info is thin, say so — don't fabricate.

5. **Scope Definition**
   - **In scope** — Explicit list of what's being built/delivered
   - **Out of scope** — Explicit list of what's NOT included (this prevents scope creep)
   - **Gray area** — Things that were discussed but not confirmed. These need resolution before proposal.

6. **Technical Requirements** — Platform, integrations, performance targets, any technical constraints

7. **Content Requirements** — What content exists, what needs creating, who's responsible for each piece

8. **Brand & Design Direction** — Aesthetic targets, emotional direction, reference sites with notes on what specifically to reference from each

9. **Competitive Landscape** — What the research turned up, opportunities for differentiation

10. **Timeline & Constraints** — Key dates, dependencies, risks to timeline

11. **Budget Framework** — Known budget, estimated range based on scope, or flags if budget seems misaligned with scope

12. **Open Questions** — Everything that's still unresolved, prioritized:
    - 🔴 **Blockers** — Can't write a proposal without these answers
    - 🟡 **Important** — Should resolve before design starts
    - 🟢 **Nice to have** — Can figure out during the project

13. **Downstream Actions** — What happens next with this spec:
    - "Ready for proposal" → tells Bradley to run the proposal-generator skill
    - "Ready for estimate" → tells Bradley to run the project-estimator skill
    - "Needs more info" → lists exactly what's missing before proceeding
    - Links to relevant Azul Arc skills for next steps

---

## Design Specifications

Use the same Azul Arc internal document visual system (Playfair Display + Inter, navy/steel/accent tokens, flowing gradient background). Differentiate from other docs:

- **Hero accent color:** Blue (signals "starting point / planning")
- **Status badge:** Shows spec completeness percentage based on how many sections have real content vs. placeholders
- **Open questions section:** Visually prominent — this is the actionable output

---

## Questionnaire Style

The questionnaire should feel like a conversation, not a form. Key principles:

- **Ask 2-4 questions at a time, max.** Don't dump everything at once.
- **Use the ask_user_input tool** for bounded choices (project type, budget range, timeline). Use conversational questions for open-ended stuff.
- **Adapt based on answers.** If Bradley says "budget is TBD," don't ask follow-up budget questions — just note it as an open question in the spec.
- **Skip what's obvious.** If Bradley already provided info in his opening message, don't re-ask it.
- **Be done in 3-5 rounds of questions.** If you're going beyond that, you're over-interviewing. Capture what you have, flag gaps, and generate the spec.

---

## Relationship to Other Skills

This skill is the **upstream entry point** for:
- **proposal-generator** — Uses the spec to build client-facing proposals
- **project-estimator** — Uses the spec to estimate hours and budget
- **discovery-brief** — Uses the spec + onboarding + kickoff notes for the design-phase brief
- **website-ia-wireframe** — Uses the spec's scope and content sections for IA planning

The spec should contain enough information that these downstream skills can run without Bradley re-explaining the project from scratch. That's the whole point — capture it once, use it everywhere.

---

## Edge Cases

- **Bradley doesn't know much yet:** That's fine. Generate a thin spec with lots of open questions. The spec is still valuable as a "here's what we need to figure out" document.
- **It's a quick side project:** Abbreviate. Skip competitive analysis, skip brand section, just capture: what, why, MVP scope, tech, and go.
- **Client already has a brief or RFP:** Ask Bradley to paste it. Extract everything you can from it, then only ask about gaps.
- **Project was already discussed in a previous conversation:** Search conversation history for context before asking questions Bradley already answered.`
  }
];

type OpenWindow = {
  id: string;
  skillId: string;
  zIndex: number;
  isMinimized: boolean;
  x: number;
  y: number;
};

export default function App() {
  const [windows, setWindows] = useState<OpenWindow[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [highestZIndex, setHighestZIndex] = useState(10);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const desktopRef = useRef<HTMLDivElement>(null);

  const openWindow = (skillId: string) => {
    const existingWindow = windows.find(w => w.skillId === skillId);
    if (existingWindow) {
      if (existingWindow.isMinimized) {
        setWindows(windows.map(w => w.id === existingWindow.id ? { ...w, isMinimized: false, zIndex: highestZIndex + 1 } : w));
      } else {
        setWindows(windows.map(w => w.id === existingWindow.id ? { ...w, zIndex: highestZIndex + 1 } : w));
      }
      setActiveWindowId(existingWindow.id);
      setHighestZIndex(prev => prev + 1);
      return;
    }

    const offset = windows.length * 20;
    const newWindow: OpenWindow = {
      id: Math.random().toString(36).substring(7),
      skillId,
      zIndex: highestZIndex + 1,
      isMinimized: false,
      x: 40 + offset,
      y: 40 + offset,
    };
    setWindows([...windows, newWindow]);
    setActiveWindowId(newWindow.id);
    setHighestZIndex(prev => prev + 1);
  };

  const closeWindow = (id: string) => {
    setWindows(windows.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (id: string) => {
    setWindows(windows.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const focusWindow = (id: string) => {
    setWindows(windows.map(w => w.id === id ? { ...w, zIndex: highestZIndex + 1, isMinimized: false } : w));
    setActiveWindowId(id);
    setHighestZIndex(prev => prev + 1);
  };

  // Close start menu when clicking outside
  useEffect(() => {
    const handleClick = () => setStartMenuOpen(false);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const [booting, setBooting] = useState(true);
  const [bootText, setBootText] = useState<string[]>([]);

  useEffect(() => {
    const bootSequence = [
      "Starting SkillOS 95...",
      "Memory Test: 640K OK",
      "Loading drivers...",
      "Mounting C: drive...",
      "Initializing AI Agent Subsystem...",
      "Loading skills...",
      "Welcome."
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < bootSequence.length) {
        setBootText(prev => [...prev, bootSequence[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(() => setBooting(false), 500);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  if (booting) {
    return (
      <div className="h-screen w-screen bg-black text-white p-4 font-mono text-lg flex flex-col">
        {bootText.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        <div className="animate-pulse mt-2">_</div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col win95-text overflow-hidden bg-[#008080] relative">
      {/* CRT Scanline Overlay */}
      <div className="pointer-events-none absolute inset-0 z-[9999] opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, #000 1px, #000 2px)' }}></div>
      
      {/* Desktop Area */}
      <div className="flex-1 relative p-4" ref={desktopRef}>
        <div className="flex flex-col gap-6 items-start">
          {SKILLS.map((skill) => (
            <div
              key={skill.id}
              className="flex flex-col items-center gap-1 cursor-pointer group w-24"
              onDoubleClick={() => openWindow(skill.id)}
              onClick={() => {
                // Single click could select, but let's just make it open on double click, or single click for ease of use on web
                openWindow(skill.id);
              }}
            >
              <div className="w-12 h-12 flex items-center justify-center text-white group-hover:bg-[#000080] group-hover:border-dotted group-hover:border border-transparent">
                <skill.icon size={32} />
              </div>
              <span className="text-white text-center text-sm leading-tight px-1 group-hover:bg-[#000080] group-hover:border-dotted group-hover:border border-transparent">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Windows */}
        {windows.map(win => {
          const skill = SKILLS.find(s => s.id === win.skillId);
          if (!skill || win.isMinimized) return null;
          return (
            <SkillWindow
              key={win.id}
              window={win}
              skill={skill}
              isActive={activeWindowId === win.id}
              onClose={() => closeWindow(win.id)}
              onMinimize={() => minimizeWindow(win.id)}
              onFocus={() => focusWindow(win.id)}
              desktopRef={desktopRef}
            />
          );
        })}
      </div>

      {/* Taskbar */}
      <div className="h-10 win95-out flex items-center px-1 gap-1 z-50 relative">
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            className={`win95-btn h-8 px-2 font-bold flex items-center gap-2 ${startMenuOpen ? 'active' : ''}`}
            onClick={() => setStartMenuOpen(!startMenuOpen)}
          >
            <WindowsLogoIcon size={16} />
            Start
          </button>
          
          <AnimatePresence>
            {startMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.1 }}
                className="absolute bottom-full left-0 mb-1 w-48 win95-out flex flex-col p-1 z-50"
              >
                <div className="bg-[#000080] text-white p-2 font-bold flex items-center gap-2">
                  <span className="transform -rotate-90 origin-left translate-y-8 translate-x-2 absolute text-xl tracking-widest">SkillOS</span>
                  <div className="ml-6 flex flex-col">
                    {SKILLS.map(skill => (
                      <button
                        key={skill.id}
                        className="text-left px-2 py-1 hover:bg-[#000080] hover:text-white flex items-center gap-2"
                        onClick={() => {
                          openWindow(skill.id);
                          setStartMenuOpen(false);
                        }}
                      >
                        <skill.icon size={14} />
                        {skill.name}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-px h-6 bg-[#808080] border-r border-white mx-1" />

        <div className="flex-1 flex gap-1 overflow-x-auto">
          {windows.map(win => {
            const skill = SKILLS.find(s => s.id === win.skillId);
            if (!skill) return null;
            return (
              <button
                key={win.id}
                className={`win95-btn h-8 px-2 flex items-center gap-2 min-w-[120px] max-w-[160px] truncate ${activeWindowId === win.id && !win.isMinimized ? 'active' : ''}`}
                onClick={() => focusWindow(win.id)}
                style={activeWindowId === win.id && !win.isMinimized ? {
                  borderTop: '2px solid #000000',
                  borderLeft: '2px solid #000000',
                  borderRight: '2px solid #ffffff',
                  borderBottom: '2px solid #ffffff',
                  boxShadow: 'inset 1px 1px 0 #808080, inset -1px -1px 0 #dfdfdf',
                  paddingTop: '2px',
                  paddingLeft: '2px',
                  backgroundColor: '#dfdfdf'
                } : {}}
              >
                <skill.icon size={14} />
                <span className="truncate">{skill.name}</span>
              </button>
            );
          })}
        </div>

        <div className="win95-in h-8 px-2 flex items-center text-sm">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}

interface SkillWindowProps {
  key?: string | number;
  window: OpenWindow;
  skill: Skill;
  isActive: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  desktopRef: React.RefObject<HTMLDivElement | null>;
}

function SkillWindow({ window, skill, isActive, onClose, onMinimize, onFocus, desktopRef }: SkillWindowProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(skill.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([skill.code], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${skill.id}.js`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      drag
      dragConstraints={desktopRef}
      dragMomentum={false}
      onMouseDown={onFocus}
      initial={{ scale: 0.9, opacity: 0, x: window.x, y: window.y }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.1 }}
      style={{ zIndex: window.zIndex }}
      className="absolute top-0 left-0 w-[400px] win95-out flex flex-col"
    >
      {/* Title Bar */}
      <div 
        className={`h-6 px-1 flex items-center justify-between ${isActive ? 'bg-[#000080] text-white' : 'bg-[#808080] text-[#c0c0c0]'}`}
      >
        <div className="flex items-center gap-1 font-bold px-1">
          <skill.icon size={14} />
          {skill.name}
        </div>
        <div className="flex gap-1">
          <button className="win95-btn w-5 h-5 flex items-center justify-center text-black" onClick={(e) => { e.stopPropagation(); onMinimize(); }}>
            <Minus size={12} strokeWidth={3} />
          </button>
          <button className="win95-btn w-5 h-5 flex items-center justify-center text-black" onClick={(e) => { e.stopPropagation(); }}>
            <Square size={10} strokeWidth={3} />
          </button>
          <button className="win95-btn w-5 h-5 flex items-center justify-center text-black" onClick={(e) => { e.stopPropagation(); onClose(); }}>
            <X size={14} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="flex gap-2 px-2 py-1 text-sm border-b border-[#808080]">
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer"><span className="underline">F</span>ile</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer"><span className="underline">E</span>dit</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer"><span className="underline">V</span>iew</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer"><span className="underline">H</span>elp</span>
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col gap-3">
        <div className="flex gap-3 items-start">
          <div className="w-12 h-12 flex items-center justify-center win95-in bg-white">
            <skill.icon size={24} className="text-[#000080]" />
          </div>
          <p className="text-sm leading-tight flex-1">
            {skill.description}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between items-end">
            <span className="text-sm">Source Code:</span>
            <button 
              className="win95-btn px-2 py-1 text-xs flex items-center gap-1"
              onClick={handleCopy}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="win95-in p-2 bg-white h-32 overflow-y-auto">
            <pre className="font-mono text-xs text-[#000080] whitespace-pre-wrap">
              {skill.code}
            </pre>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-2">
          <button className="win95-btn px-4 py-1 font-bold" onClick={handleDownload}>
            Download
          </button>
          <button className="win95-btn px-4 py-1" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </motion.div>
  );
}
