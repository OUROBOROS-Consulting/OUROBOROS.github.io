---
title: Vibe Coding My Own Website
description: Months of AI-assisted development, a full rebuild, and what it showed me about the difference between software that works and software that is sound.
layout: sections
section_layout: stacked
back_url: /work/case-studies/
category: AI-Assisted Development
work_type: In-house project
hero_icon: ph-code
lede: A working website is not a sound one. Months of vibe coding showed me the difference.
date: 2026-12-17
tags: [Experiment, What Broke, Rebuild, Questions]

about:
  heading: Engagement Overview
  body: >
    I spent months vibe coding to see what non-technical founders are up against. My concern is
    not that the AI output is bad. It lacks the foundation and architecture that real-world use
    requires. I supervised closely, and I still deployed code that was functionally correct and
    architecturally bloated. I rebuilt most of this website by hand.

pull_quote: >
  "The prompt did it" is not an acceptable post-mortem.

sections:
  - id: experiment
    heading: The Experiment
    body_paragraphs:
      - >
        I built this site with Claude Code as a development collaborator, and I treated the
        project as research. Non-technical founders are shipping agent-built software to clients
        right now. I wanted to see what that process produces when someone who can read the code
        is watching.
      - >
        Claude and I deployed a site that looked finished. The syntax was clean (the model was
        trained on experienced developers). The visuals were polished. It passed the only test
        most founders apply: does it work?

  - id: what-broke
    heading: What Broke
    body_paragraphs:
      - >
        Working is a low bar. The code was bloated, redundant, and hard to reason about. Design
        tokens were duplicated. Interface patterns followed no standardized design system.
        Page templates multiplied. Each decision was reasonable on its own. In aggregate, they
        produced dysfunction.
      - >
        Then there were the comments. Nobody writes that many comments in a CSS file for a human
        reader. They were notes from Claude, for Claude. I have since seen the same pattern on
        sites that people present to clients.
      - >
        The security problems were worse. In my development branches, I found hardcoded
        credentials and personally identifiable information (PII) of vulnerable individuals in
        generated code. AI also suggests deprecated libraries and patterns prone to injection
        attacks. Extra lines of code are extra attack surface, and they cost performance. A
        founder who cannot read the output may be automating their own attack surface.
      - >
        The accessibility problems were structural. The generated markup lacked the ARIA
        landmarks and semantic structure that assistive technology depends on. A vibe-designed
        interface can create exposure under ADA and WCAG. If the interface is not structurally
        sound, it can actively harm the people using it. (This is not legal advice.)

  - id: my-part
    heading: My Part
    body_paragraphs:
      - >
        I was the developer who allowed this. I accepted each change, and I let the pile grow.
        I also did not have a rigorously defined design system when I started. That was the root
        error, and the model did not correct it.
      - >
        I can critique the implementation because I know how to program. I caught my own
        mistakes, slowed down, and used my own skills to do it properly. That is the point of
        the case study. It took two of us to produce the mess, and only one of us could see it.

  - id: rebuild
    heading: The Rebuild
    body_paragraphs:
      - >
        I stepped back and defined a coherent design system first. Then I recoded the majority of
        the site by hand to the cybersecurity and accessibility standards I internalized in
        Federal IT.
      - >
        The first version looks more tasteful than the typical vibe-coded site, but I could not
        maintain it. The second is less flashy and more elegant. Every decision has a reason,
        and I can maintain all of it alone.
      - >
        I still used a coding agent for bounded tasks, such as finding redundant page templates.
        The agent finds candidates. I decide what stays.

  - id: questions
    heading: Questions for Founders
    body_paragraphs:
      - >
        If you built something with substantial AI assistance, can you defend the implementation?
        Can you fix it without the AI? You have not defined what functional software is. Without
        that definition, you cannot tell a working product from a time bomb.
      - >
        LLM-generated code is not inherently bad. It is not inherently secure either, and it is
        rarely easy to maintain. Unconstrained output can look perfect and personalized on the
        surface, and still be built on sand. There is far more to reliable software than whether
        it runs.

  - id: regulated
    heading: Regulated Industries
    body_paragraphs:
      - >
        If you cannot explain why a system made a decision, you cannot trust it in production.
        AI-generated workflows often lack the deterministic guardrails that regulated industries
        require. When the system fails, "the prompt did it" is not an answer. You may have to
        give a better one in front of regulators.
      - >
        I review AI-built software for founders and small firms: security, accessibility,
        architecture, and whether the owner can maintain it. See the
        [Technology & AI Consulting service](/services/technology/).
---
