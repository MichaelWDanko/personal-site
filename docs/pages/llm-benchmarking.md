# Can local AI do real work?

[The benchmark article](../../llm-benchmarking.html) asks two questions about Michael’s MacBook Pro. Can a local model help him write, summarize and work through ideas? How reliably can it finish a job when it has to gather the information itself?

Open with a task that makes the difference clear. For a launch review, Michael can paste four documents into a prompt or ask an agent to find and read them. A quick recommendation is worth less if the agent skipped the incident log.

## Preserve the comparison

- Direct runs supply the evidence in the prompt. In Hermes, the model receives agent instructions and tool descriptions and decides which files to open and commands to run. The elapsed time includes that work.
- Keep the conversation, recall, document review, debugging and release triage tasks distinct. Compare the extra tools and extra instructions tests to their matching tasks. A single average across all of them would hide the differences.
- Preserve the tested model names, versions and configurations. Explain MLX as a framework and GGUF as a file format. Avoid attributing a difference to model size alone when the software or format also changes.
- Keep the findings and Michael’s recommendation tied to these runs. Account for missing steps, incomplete answers and stalls as well as speed. The tables omit the quality scores that informed his choice.

## Read the results correctly

In the [technical breakdown](../../llm-benchmarking.html#technical-breakdown), explain what each group of times represents before showing the table.

| Results | How to interpret them |
| --- | --- |
| Conversations | Totals over 22 turns for the long conversation and 12 for recall. |
| Task tests and variants | Averages for direct tests and individual runs for Hermes. |
| Memory and startup | Peak memory and server startup measured in direct testing. Recommendations consider both sets of tests. |

## Check a revision

Verify changed results against the original test records. Check the narrative, units, rounding, headers, tooltips and recommendations together. Keep the separate Local Models study’s results distinct. If the records for a new comparison are missing, flag the gap.

Check the jump to the technical breakdown, horizontal scrolling on phones and column help with both hover and keyboard focus.
