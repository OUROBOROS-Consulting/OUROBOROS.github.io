---
title: "Building a Team of Local AI Agents"
description: "How I configured a local agent with constrained permissions, and the one rule that governs it: separate reach from execution."
layout: sections
section_layout: stacked
back_url: /work/case-studies/
category: Agentic AI
work_type: In-house project
hero_icon: ph-robot
lede: "An agent that reads untrusted content should not also run commands without limits."
date: 2026-12-17
tags: [Local Models, Security]

about:
  heading: Project Overview
  body: >
    I needed an agent that moves files, and I wanted its behavior to be predictable. I defined
    narrow rules first, then tested on my Downloads folder. The test produced the principle that
    governs everything else I run: no profile gets both web access and terminal
    execution unless it has blocked tools and a narrow job.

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
        combination. The exception is a profile with a narrow job and blocked tools, and I
        treat it as a risk to keep checking.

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
        and education follow the same rule: no web and terminal together. Only `designer`
        has both. It does Figma work, has a narrow scope, and has tools blocked. Any profile with web or terminal access uses
        a standard model, not an experimental one.
      - |
        | Profile | Job | Web | Terminal |
        |---|---|---|---|
        | `default` | Operations | Off | On, with tools blocked |
        | `cmo` | Market research | On | Off |
        | `clients` | Acquisition | On | Off |
        | `jobs` | Applications | On | Off |
        | `educator` | Education | Off | On, with tools blocked |
        | `experimental` | Testing | Off | Off |
        | `osint` | OSINT investigation | Off | On, with tools blocked |
        | `designer` | Design (Figma) | On | On, with tools blocked |
      - >
        Each profile lives in its own directory with its own configuration, so one profile cannot
        see another's settings or files. Profiles with terminal access also have specific tools
        blocked. The permissions come from the file system and the config, not from the model's
        promise to behave.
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
        The second test was LinkedIn pruning. I had 936 connections and a target of 500. I
        exported the connection list to a local CSV, so no web content entered the agent's
        context. The whole job ran on a private AI setup: a local model on my own machine. No
        connection data (names, employers, titles) was sent to a cloud-based API. The agent worked in batches of 50 and marked each row Keep, Delete, or Unsure.
        The rules were explicit: potential clients in regulated industries stay, students go,
        and senior people and anyone at a company I would want to work for are never deleted. I
        reviewed every batch before anything changed.
      - >
        Result so far: 936 connections down to 800, on the way to a target of 500. I remove
        connections in stages. A large one-time drop could draw the platform's attention, so I
        spread the cuts out. The rules stay conservative (I never delete senior people or anyone
        at a company I would want to work for). A list of this kind is personal data about
        other people. It never left my machine.

  - id: usage
    heading: Thirty Days of Use
    body_paragraphs:
      - >
        The dashboard covers 18 November to 17 December 2026.
      - |
        | Measure | Count |
        |---|---|
        | Chats | 90 |
        | API calls | 3,500 |
        | Tokens in | 26.9 million |
        | Tokens out | 1.2 million |
      - >
        Input outweighs output about 22 to 1. An agent re-reads its instructions, tool results,
        and file contents on every step, so most tokens go in. The six most-used models were all
        local: three Gemma 4 variants, two Qwen 3.5 9B variants, and Qwen3 30B-A3B. That volume
        cost me time, not per-token fees, and it let me rerun jobs without watching a meter.
      - >
        The most-used skill was the agent's own (9 actions). Obsidian, OSINT investigation, and
        Himalaya (email) followed, with 3 to 4 actions each. The numbers are small because the
        profiles are narrow.

  - id: hardware
    heading: What It Runs On
    body_paragraphs:
      - >
        A local agent is limited by memory before anything else. The model has to fit in RAM (or
        unified memory on a Mac) with room left for the context window, the operating system, and
        everything else you have open. If it does not fit, it swaps to disk and becomes unusable.
      - >
        My machine is a MacBook Pro with an Apple M3 Max and 48 GB of unified memory, running macOS 27.2. I run several models through Ollama and pick
        one per profile: Gemma 4 (a 26B version, and a 64k-context version), Qwen 3.5 9B, and
        Qwen3 30B-A3B (a mixture-of-experts model that activates only part of its weights per
        token). In a timed test, Gemma 4 (the default
        tag) generated about 59 tokens per second, and processed a prompt at about 294 tokens per
        second. A 1,760-token answer took 30 seconds, and loading the model took under a third of
        a second.
      - >
        As a rule of thumb, a quantized model needs roughly its file size in free memory, plus
        headroom for context. A 9B-class model is about 5 GB on disk (see the
        [local AI assistant tutorial](/resources/tutorial-local-ai-assistant/)). Larger
        models need more memory, and they run slower on the same chip.
      - >
        Rough guidance for other setups follows. These are rules of thumb, not benchmarks, and
        they assume 4-bit quantized models.
      - |
        | Memory | Comfortable model size | Good for |
        |---|---|---|
        | 16 GB | Up to about 9B | File moves, sorting, short summaries. Close other apps. |
        | 32 GB | Up to about 14B to 20B | Daily assistant work with moderate context. |
        | 48 GB (mine) | Up to about 30B, with long context | Several profiles, 64k-context runs, other apps open. |
        | 64 GB or more | Larger models, or two resident at once | Heavier reasoning, a dedicated agent machine. |
      - >
        Three notes. First, on a Mac the model shares unified memory with everything else, so
        leave a third free. Second, on a PC the limit is the graphics card's memory (VRAM), not
        system RAM. A card with 12 to 16 GB of VRAM fits roughly a 9B to 14B model. Third, long
        context costs extra memory, so a 64k-context run needs more room than the same model at
        a short context.
      - >
        Storage is the quiet cost. Each model is roughly 5 to 20 GB, and I keep several. Plan on
        512 GB at minimum and 1 TB if you want to switch models freely. A dedicated machine is
        better than your daily laptop, because the agent competes with your own work for memory.

  - id: strengths
    heading: What Local Does Well
    body_paragraphs:
      - >
        **Privacy.** Documents, contact lists, and client material stay on the machine. Nothing is
        sent to a vendor, retained in logs I do not control, or used for training. See my
        [LLM disclosure](/llm-disclosure/) for how I sort material.
      - >
        **Cost.** Inference is free after the hardware. There is no meter, so rerunning a batch
        costs nothing but time.
      - >
        **Control.** I pick the model, the version, and the permissions. Nothing changes under me
        because a provider updated an endpoint.
      - >
        **Offline use.** Profiles with web access off do not need a connection at all.

  - id: limits
    heading: Where It Falls Short
    body_paragraphs:
      - >
        **Reasoning and instruction-following.** Models small enough to run locally are weaker
        than frontier models. They miss edge cases, drift from long instructions, and handle
        multi-step tool use less reliably. My clearest failure was operational. A profile I had
        defined returned: "The gateway does not serve profile 'clients'." A profile on disk is
        not a profile in service, so I now check what the gateway is serving before I rely on
        one. A reasoning failure: when
        something does not work, Hermes gives up quickly and switches to a different approach,
        instead of troubleshooting the approach I asked for. A hosted frontier model usually
        persists longer. I now name the method in the instruction, and I tell the agent to report
        the error and stop rather than substitute another route.
      - >
        **Speed.** About 59 tokens per second is readable in real time, but a long answer still
        took 30 seconds, and a multi-step agent job chains many such calls. Hosted models are
        usually faster. Long contexts slow a local model further.
      - >
        **Local is not safe by default.** A local model can be prompt-injected exactly like a
        hosted one. Privacy comes from where the data lives. Safety comes from the profile rules.
        That is why any profile with web or terminal access uses a standard model, and why a
        profile gets both only with blocked tools and a narrow job.
      - >
        **You are the administrator.** Updates, model selection, storage, backups, and
        troubleshooting are yours. For a client without IT support, that is a real cost.
      - >
        **Some tasks should go elsewhere.** If the work needs frontier reasoning and the material
        is not sensitive, a hosted model is the better tool. The decision is per task, not per
        philosophy.

  - id: reflection
    heading: What This Demonstrates
    body_paragraphs:
      - >
        The useful question is not "Can AI do this?" It is "Given that I allow only these
        permissions, what result can I guarantee?" A constrained agent gives you a provable
        answer. An unconstrained one gives you a demo.
      - >
        The pruning job is the point. It handled a list of real people's names and employers
        without any of it reaching a cloud service. That is what a private AI setup buys you.
      - >
        This is the setup I help clients build: narrow roles, no combined reach and execution,
        and a human reviewing the output before it matters.
---
