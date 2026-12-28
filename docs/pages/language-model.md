# How a language model works

The [article](../../language-model.html) is for someone with no background in AI or advanced math. By the end, they should be able to explain how a model learns from text and how that same model answers “It’s raining. What should I take on my walk?”

Keep one continuous article with [training](../../language-model.html#training) first and [processing a prompt](../../language-model.html#inference) second. Keep the direct URL available and leave the article off the visible homepage.

Keep existing heading and section IDs stable when editing titles. Each heading needs a unique link target, either its own ID or the ID of its enclosing section. The copy button uses the address where the reader opened the article. Check that a copied diagram link opens the matching step in both pinned and inline layouts.

## How much to explain

**Introduce a concept with just enough information to understand the current step. Explain its mechanics when those mechanics become the subject of the article.**

For example, the opening can say the model gave “umbrella” a 3% chance of coming next. That gives the reader a reason to find out how the model got there. The explanation of loss can wait until the model has made its prediction.

When attention first uses a weight, explain that it’s a parameter the model uses to multiply an input. Identify the input and continue the calculation. Explaining how the training program changes the weight here would interrupt the calculation before the reader knows what the weight helped produce.

- Explain the problem a step solves before naming the mechanism. When returning from an overview to the first step, say what the model has calculated so far and what it still needs to do.
- Keep essential definitions in the main text, before the first sentence, table or diagram that depends on them. A heading or contents link can name a topic in advance.
- Use expandable questions for deeper math, exceptions and comparisons. Each answer should make sense with all other questions closed. Briefly explain any terms borrowed from another answer.
- Name what a calculation measures. Attention compares input rows, the output layer scores possible next tokens and the training program checks the prediction against the story. Calling all three “the score” makes it easy to lose track of the question being answered.
- Use first person for Michael’s examples and third person for the model, training program and software. Keep the actor clear. Avoid staged instructions like “Let’s work this out” and combine short paragraphs that continue the same thought.

## Teaching sequence

Each stage builds on the rows above it. Use this order to check what a reader can follow, even if the article’s headings change.

| Stage | What the reader needs here | What can wait |
| --- | --- | --- |
| [Opening and training](../../language-model.html#training) | Relate chatbots, AI and large language models. Pair the rainy walk with “How much rain does my garden need?” before referring back to the garden question. Introduce the sample model, its initially random numbers and the cycle of predicting, checking and trying again. | The calculations behind a prediction or update. |
| [Training text](../../language-model.html#data) | Compare the rain and lunch stories. In both, the model predicts what follows “Grab an.” The clue is in the previous sentence. | Corpus selection, filtering and real examples from coding and medical research. |
| [Tokens and IDs](../../language-model.html#tokens) | Move from predicting words to predicting tokens. Explain spaces, punctuation, word fragments, reusable vocabulary entries and why tokenizers can disagree. Identify the sample tokenizer’s simplifications. | How a tokenizer builds its vocabulary and comparisons of real tokenizers. |
| Embeddings | An ID selects a stored row. Define an embedding, a vector, its components and its dimension. Explain that training can change the values in a row while the token ID stays fixed. Name those adjustable parameters before using model-size labels. | Where all the parameters in a large model come from. |
| [Inside a Transformer](../../language-model.html#layers-and-attention) | Explain how a Transformer uses clues from other tokens. Assume readers know the word “architecture.” Show which tokens the decoder-only model can use for each prediction and why it can work on two predictions at once without seeing either answer early. | Position tables, temporary vectors and layers. |
| [Combining a token with its position](../../language-model.html#word-order) | Show why the same embedding needs position information. Introduce the position table, count across the passage and look up both rows. Introduce the temporary vector as the six sums of matching components. Explain why it can change while the two stored rows stay intact. | Different table widths, alternative position methods and long inputs. |
| [How a layer adds context](../../language-model.html#what-a-layer-does) | Show why “an” still has the same starting vector in both stories. Introduce layers here as the calculations that update each token’s temporary vector. Explain how attention lets “raining” or “lunchtime” influence the row for “an.” | What layer 2 receives. |
| [Weights](../../language-model.html#layer-weights) and [shares](../../language-model.html#token-shares) | Identify the component being adjusted. Calculate one weighted sum per visible row, then explain how attention determines each row’s share. Combine contributions before revealing the adjustment. | How training changes weights. Technical names for queries, keys, values and masking can stay optional. |
| [Feed-forward network](../../language-model.html#feed-forward) and [next layer](../../language-model.html#next-layer) | Explain the second adjustment using one updated row at a time. Show the full sheet passing to the next layer only after both adjustments. | Other architectures and implementation details. |
| [Prediction](../../language-model.html#prediction) | Explain how the updated row for “an” can reflect all five tokens. Connect its six components to output weights, a score per possible next token and probabilities. Explain why the probability of the actual next token determines the penalty called loss. | The softmax and cross-entropy formulas. |
| [Learning](../../language-model.html#update) | Trace feedback to a weight used earlier. Explain backpropagation, learning rate and one training step. Show the effect of trying again. | Gradient arithmetic and alternative optimizers. |
| [Scale](../../language-model.html#scale), [model size](../../language-model.html#parameters) and [work](../../language-model.html#work) | Distinguish examples, tokens, batches and steps. Compare 100,000 and 1,000,000 steps. Explain total and active parameters, then how model size, batch size and repeated work affect computation. | Detailed cost assumptions and distributed training. |
| [Testing](../../language-model.html#testing) and [fine-tuning](../../language-model.html#fine-tuning) | Test on unseen text with fixed weights. Explain why predicting a continuation and giving a useful answer require different practice. Identify what the team saves. | Checkpoint selection and preference training details. |
| [Processing a prompt](../../language-model.html#inference) | Distinguish the chat app, model server and tokenizer. Reuse the trained model. Show what changes with context and what stays fixed during inference. | Runtime details, chat templates and prefill. |
| [Choosing](../../language-model.html#choice) and [repeating](../../language-model.html#reply) | Separate predicting probabilities from choosing a token. Add each choice to the context, predict again, stop and turn IDs back into text. Return to the [sunny walk and garden](../../language-model.html#context). | Sampling settings, caching and streaming. |

## Keep the example consistent

The sample is a three-layer decoder-only Transformer. Identify when the article switches to Qwen3-30B-A3B for parameter counts and then to a simpler dense model for the calculator. Keep illustrative values distinct from measured results. Tie real model claims to the article’s sources.

- **Token count and identity.** The sample tokenizer splits “It’s raining. Grab an umbrella.” into seven tokens with six distinct IDs because both periods use ID 9. The model sees the first four tokens through “Grab” when predicting “an,” and the first five through “an” when predicting “umbrella.” The training text supplies “an” regardless of the first prediction.
- **Position and width.** The token “an” has ID 23 and appears fifth. Its embedding comes from row 23 and its position vector from row 5. Adding six pairs gives a temporary vector with six components. The first is `0.11 + 0.06 = 0.17`. The 12 stored values remain in the two tables.
- **Adjustments per token.** Attention produces six adjustments for each token, one per component. The feed-forward network makes a second set of six. The number of rows a token can use depends on its position. The number of components stays six.
- **Weights and shares.** Weights are stored parameters. For the first adjustment, the same six weights apply across all five input rows. Walk through the first multiplication for “an” in the prose (`0.17 × 1.20 = 0.204`) and show all six in the table. The six results add up to `0.10` for “an.” Using the same weights gives `0.40` for “raining.” Attention calculates shares for the current passage. They add up to 100% across the visible rows for “an.” A larger share can still produce a smaller or negative contribution.
- **One component through layer 1.** Show how the contributions produce `+0.05` before moving from `0.17` to `0.22`. Explain the feed-forward adjustment of `−0.03` before showing `0.19`. Changing “raining” to “lunchtime” illustrates how identical starting values for “an” can diverge.
- **What changes when.** Temporary vectors change during a prediction. After scoring the prediction, explain backpropagation using the same first component. Account for all five uses of the shared weight. The training program raises it from `1.20` to `1.21`. Holding the component value at `0.17` shows how its contribution to the weighted sum changes from `0.204` to `0.2057`. The example’s 7% probability depends on the updated model as a whole. During inference the weights stay fixed as the reply grows.

## Review every revision in context

1. Before editing, identify the question the passage answers, the concepts it assumes and where each is first explained. Trace changed terms, numbers and examples through later prose, diagrams, captions, controls and accessible labels.
2. Read the article from start to finish with all optional questions closed. A preview can set up the question a later section answers. Within a calculation, give the goal first and show where each result comes from before using it. Remove repeated explanations and fix unexplained jumps back to an earlier stage. Then open each question on its own.
3. Check the [interactive diagrams](../../language-model.js) and [responsive layout](../../language-model.css) against the same order. Keep text first, blue emphasis on key terms, numbered token positions and consistent token colors. Match each `data-step` heading with its diagram. Preserve token selection in both lookup and weighted-sum tables.
4. For changes affecting presentation or interaction, verify desktop scrolling, Back, Next and Restart, phone reading order, keyboard use, light and dark themes, reduced motion and the fallback without JavaScript. Readers should encounter the explanation with the corresponding diagram even when the diagram cannot stay pinned. Check the calculator and its reset when changing scale examples.
