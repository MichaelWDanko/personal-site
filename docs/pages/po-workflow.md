# How I use AI as a product owner

[This draft](../../po-workflow.html) follows work Michael does around software development. Show how an idea from a conversation becomes something a team can act on, and where Michael still has to make a decision.

## Follow the work

1. Start with the [day-to-day workflow](../../po-workflow.html#workflow). A transcript, screenshot or set of rough notes preserves details that can get lost in a polished request.
2. Show how the model helps interpret those details. Introduce a skill when the reader needs to understand how recurring work follows a consistent structure. Explain connected tools through the information the agent can use or the action it can take.
3. Use Jira to make the handoff concrete. Distinguish drafting a ticket from creating one in a connected system. Keep prioritization, review and the final call with Michael.
4. Tie the discussion of APIs and exports to the work they enable. Distinguish Michael’s current practice, his opinion about where software is going and ideas he’s still trying.

## Keep the prompt starters useful

The [examples](../../po-workflow.html#prompt-examples) are starting points. Each needs a place for the original context, a clear request and enough direction to preserve the intent.

| Request | What the example should preserve |
| --- | --- |
| Roadmap | Business problem, scope, exclusions, risks and assumptions. |
| Delivery | Observable behavior and acceptance criteria the team can check. Leave room for implementation decisions. |
| Defect | Expected and actual results, environment and reproduction steps. Avoid guessing the cause. |
| Technical debt | Versions, services, dependencies, risk and validation needs. |

## Check a revision

Try reading each prompt on its own. Verify that its requested output matches the surrounding example and that any named skill or capability is accurate. Keep examples free of private work details. Check both jump links and make sure long prompts remain legible and easy to copy on a phone.
