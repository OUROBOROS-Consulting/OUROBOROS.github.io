---
title: "Building a Team of Local AI Agents"
description: "How I configured a local agent with constrained permissions, and the one rule that governs it: separate reach from execution."
layout: sections
section_layout: stacked
back_url: /work/case-studies/
category: Agentic AI
work_type: In-house project
hero_icon: ph-robot
lede: "An agent that reads untrusted content must never also run commands."
date: 2026-12-17
tags: [Local Models, Security]

about:
  heading: Project Overview
  body: >
    I needed an agent that moves files, and I wanted its behavior to be predictable. I defined
    narrow rules first, then tested on my Downloads folder. The test produced the principle that
    governs everything else I run: no single profile gets both web access and terminal
    execution.

pull_quote: >
  Separate reach from execution.

sections:
  - id: context
    heading: The Problem
    body_paragraphs:
      - >
        Web content can carry hostile instructions (prompt injection). A terminal can run
        arbitrary code. An agent with both can read a poisoned page and then execute what the
        page tells it to do.
      - >
        The fix is structural, not behavioral. I do not ask the model to resist. I remove the
        combination.

  - id: system
    heading: The Setup
    body_paragraphs:
      - >
        The agent runs on Hermes Agent by Nous Research, with a local model. Hermes is a stateful
        orchestration layer that plans and executes multi-step tasks under defined profiles. Each
        profile sets what the agent can reach and what it can run.
      - >
        I built a private profile system around that. Each role gets its own permissions. The
        default profile handles operations with web access off. The `cmo` profile handles market
        research with no terminal. Profiles for job applications, client acquisition, OSINT,
        design, and education follow the same rule. Any profile with web or terminal access uses
        a standard model, not an experimental one.
      - >
        The result is an agent whose permissions I can list and audit, rather than a general
        assistant whose behavior I have to trust.

  - id: test
    heading: Two Tests
    body_paragraphs:
      - >
        The first test was file movement. I pointed the agent at my Downloads folder with explicit
        rules, then checked every move. It behaved as specified.
      - >
        The second test was LinkedIn pruning. I had 900 connections and a target of 500. I
        exported the connection list to a local CSV, so no web content entered the agent's
        context. The agent worked in batches of 50 and marked each row Keep, Delete, or Unsure.
        The rules were explicit: potential clients in regulated industries stay, students go,
        and senior people and anyone at a company I would want to work for are never deleted. I
        reviewed every batch before anything changed.

  - id: reflection
    heading: What This Demonstrates
    body_paragraphs:
      - >
        The useful question is not "Can AI do this?" It is "Given that I allow only these
        permissions, what result can I guarantee?" A constrained agent gives you a provable
        answer. An unconstrained one gives you a demo.
      - >
        This is the setup I help clients build: narrow roles, no combined reach and execution,
        and a human reviewing the output before it matters.
---
