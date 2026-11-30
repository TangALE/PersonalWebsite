---
title: "Music Transformer: Generating Music with Long-Term Structure"
authors: Huang et al.
year: 2018
venue: ICLR 2019
link: https://arxiv.org/abs/1809.04281
area: mir
takeaway: Relative attention lets a transformer model long-range musical repetition with much less memory.
read: 2026-11-30
---

## Summary
The paper applies the transformer to symbolic music and adds relative position attention, so the model attends to how far apart events are rather than where they sit absolutely. A memory-efficient way of computing it makes minute-long piano performances practical to model, and samples keep motifs and repetition coherent over long spans.

## My take
*Write your own view here: what you'd question, and how it connects to your work.*

## Open questions
- *What would you test next?*
