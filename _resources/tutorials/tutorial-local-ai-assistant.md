---
layout: article
title: How a Local AI Assistant Works
description: The three pieces of a local AI assistant, what stays on your computer, and what leaves.
permalink: /resources/tutorial-local-ai-assistant/
category: Resources
hero_icon: ph-head-circuit
back_url: /resources/tutorials/
lede: A model on your own computer keeps the data path inside your office.
cta_body: Want this set up on your computer? Start with a free call.
cta_label: Get in Touch
---

A solo bookkeeper wants help summarizing client emails. Pasting them into a cloud chatbot sends client financial details to a third party's servers, so the task stays manual. A model on her own computer keeps that path inside her office (and removes per-use fees).

## Three pieces

- **Model (the brain file).** A single file (about 5 GB for a 9B-class model) that holds what the AI learned in training. It writes the replies.
- **Engine (the runner).** Software that loads the model into memory and answers requests. It talks to nothing outside your computer unless you say so.
- **Assistant (the part you talk to).** It reads the files you allow, drafts, and runs approved tasks. It remembers across sessions.

## Local by default

- Your prompts and the AI's replies
- The files the assistant reads
- Conversation history and memory
- The model itself

## Leaves only if you turn it on

- Web search (the search terms go out)
- A hosted backup model (the prompt goes to that provider)
- Chat apps such as Telegram or Slack (messages pass through those services)

## Where it does well

Summarizing documents and email threads, drafting and rewording, sorting notes, and short routine tasks (renaming files, pulling figures from tables).

[See the setup service](/services/technology/#setup).
