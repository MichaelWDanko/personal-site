(() => {
  const byId = id => document.getElementById(id);
  const player = byId('player');
  const stage = byId('stage');
  const seek = byId('seek');
  const play = byId('play');
  const speed = byId('speed');

  // These sample values and patterns are fixed so rewinding always restores the same model.
  const weights = {
    start: ['+0.08', '−0.12', '+0.04'],
    update: ['+0.09', '−0.10', '+0.03'],
    trained: ['−0.21', '+0.36', '+0.17']
  };

  function layers(state) {
    const panes = [0, 1, 2].map(layer => {
      const cells = Array.from({ length: 63 }, (_, i) => {
        const x = 10 + (i % 7) * 12;
        const y = 10 + Math.floor(i / 7) * 13;
        const highlighted = i === [31, 16, 40][layer];
        const seed = state === 'trained' ? 83 : 17;
        const intensity = .15 + .8 * Math.abs(Math.sin((layer * 63 + i + seed) ** 2));
        return `<rect x="${x}" y="${y}" width="8" height="9" rx="1.7"
          opacity="${highlighted ? 1 : intensity.toFixed(2)}" ${highlighted ? 'class="sample"' : ''}/>`;
      }).join('');
      return `<g style="--layer:${layer}" transform="translate(${75 + layer * 145} 34) skewY(-16)">
        <rect x="-5" y="-3" width="100" height="133" rx="10" fill="#164fa0" stroke="#458eef"/>
        <rect width="100" height="133" rx="9" fill="url(#glass)" stroke="#9bdfff" stroke-width="1.6"/>
        <g fill="#66d7ff">${cells}</g>
      </g>`;
    }).join('');

    const links = [];
    for (let row = 0; row < 7; row++) {
      const y = 19 + row * 17;
      links.push(`M0 86C42 86 41 ${y + 27} 71 ${y + 27}`, `M465 ${y}C503 ${y} 498 86 540 86`);
      for (const x of [175, 320]) {
        for (const end of [row, (row * 3 + 2) % 7, 6 - row]) {
          links.push(`M${x} ${y}c20 0 19 ${27 + (end - row) * 17} 40 ${27 + (end - row) * 17}`);
        }
      }
    }
    return `<svg viewBox="0 0 540 174" aria-hidden="true">
      <defs>
        <linearGradient id="glass" x2=".9" y2="1">
          <stop stop-color="#2375cb"/><stop offset=".5" stop-color="#0b417c"/><stop offset="1" stop-color="#081e46"/>
        </linearGradient>
      </defs>
      <path d="${links.join('')}" stroke="#63c7ff" opacity=".5" fill="none"/>
      <path class="signal" d="${links.join('')}" pathLength="2400" fill="none" stroke="#c7faff" stroke-width="2"/>
      ${panes}
    </svg>`;
  }

  const diagrams = { start: layers('start'), trained: layers('trained') };
  function model(state = 'start', label = 'Random weights', compare = false) {
    const samples = weights[state].map((value, i) =>
      `<span style="--layer:${i}">${compare ? `<small>${weights.start[i]} ↓</small>` : ''}${value}</span>`
    ).join('');
    return `<div class="network"><b>${label}</b>${diagrams[state] || diagrams.start}<div class="samples">${samples}</div></div>`;
  }

  const rain = '<img src="images/rain-cloud.svg" alt="" />';
  const umbrella = '<img src="images/umbrella.svg" alt="" />';
  const sentence = 'It’s raining. Grab an';
  const prompt = 'It’s raining. What should I take on my walk?';
  const prefix = ['It’s', 'raining', '.', 'Grab', 'an'];
  const question = ['It’s', 'raining', '.', 'What', 'should', 'I', 'take', 'on', 'my', 'walk', '?'];
  const ids = [42, 805, 9, 26, 113, 7, 81, 51, 30, 677, 12];

  function side(label, content) {
    return `<div class="side"><b>${label}</b><div>${content}</div></div>`;
  }

  function pieces(words, numbers = [], highlights = []) {
    return `<div class="pieces">${words.map((word, i) =>
      `<span style="--i:${i}" class="${highlights.includes(word) ? 'key' : ''}">${word}${numbers.length ? `<small>${numbers[i]}</small>` : ''}</span>`
    ).join(' ')}</div>`;
  }

  function odds(rows, chosen) {
    return `<div class="odds">${rows.map(([word, value]) =>
      `<div class="${chosen === word ? 'chosen' : ''}"><span>${word}</span> ${value}%<i style="--amount:${value}%"></i></div>`
    ).join('')}</div>`;
  }

  const example = side('Text so far', rain + sentence + ' …');
  const target = side('In the text', umbrella + 'umbrella');
  const batch = side('One batch', `<div class="batch">${['Grab an umbrella.', 'Wear a hat.', 'Bring a coat.', 'Pack your boots.'].map((line, i) =>
    `<span style="--i:${i}">… ${line}<span class="marks" aria-hidden="true">${'<i></i>'.repeat(7)}</span></span>`).join('')}</div>`);
  const trained = model('trained', 'Fixed weights');

  function scale(steps) {
    const format = n => n.toLocaleString('en-US');
    const tiles = Array.from({ length: 100 }, (_, i) =>
      `<i style="--i:${i}" class="${i < steps / 10000 ? 'filled' : ''}"></i>`
    ).join('');
    return batch + `<div class="network"><b>${format(steps)} steps</b><div class="tiles">${tiles}</div><span>1 square = 10,000 steps</span></div>` +
      side('Run total', `<strong>${format(steps * 4)}</strong> examples<strong>${format(steps * 28)}</strong> tokens`);
  }

  const training = [
    {
      title: 'Start with random numbers',
      text: 'A language model predicts what text comes next. We build it in layers. Each layer uses numbers called <strong>weights</strong> to calculate what it passes to the next one. Many weights start out random. Each square represents one weight.',
      view: side('Example text', rain + sentence + ' …') + model() + side('Actual ending', umbrella + 'umbrella.'),
      motion: 'intro'
    },
    {
      title: 'Hide the next word',
      text: 'The training program splits the sentence into pieces called <strong>tokens</strong>. A token can be a word, part of one or even a period. Let’s stop after “an.” The program knows what comes next, but the model only gets the first five tokens.',
      view: side('Five tokens', pieces(prefix)) + model() + side('Hidden from model', '<span class="blank">?</span>'),
      motion: 'forward'
    },
    {
      title: 'Make a prediction',
      text: 'Each token has a number. The model uses those numbers to work out a chance, or <strong>probability</strong>, for each possible next token. “Apple” leads at 12%. “All others” groups together lots of less likely choices.',
      view: example + model() + side('Next token', odds([['apple', 12], ['umbrella', 3], ['All others', 85]])),
      motion: 'forward'
    },
    {
      title: 'Check what actually came next',
      text: '“Grab an apple” works perfectly well in English. But the text said “umbrella,” and the model gave it just 3%. The training program scores the miss. The less chance the model gave the actual token, the bigger the penalty, called the <strong>loss</strong>.',
      view: side('Top prediction', '<strong>apple</strong>12% chance') + model('start', 'Weights unchanged') +
        side('In the text', umbrella + 'umbrella<small>3% chance</small>')
    },
    {
      title: 'Make one small adjustment',
      text: 'Working backward through the layers, the program figures out which way to nudge each weight to reduce the loss. It adjusts many weights together. One round of predicting, checking and updating is a <strong>training step</strong>.',
      view: side('Training step', '<strong>1</strong>update') + model('update', 'Before → after', true) + target,
      motion: 'backward'
    },
    {
      title: 'Try the same sentence again',
      text: 'With the new weights, “umbrella” goes from 3% to 7%. “Apple” still leads, but the model gave the actual word a better chance. We’re checking the result here. We haven’t made a second update.',
      view: example + model('update', 'Updated weights') + side('Try again', odds([['apple', 11], ['umbrella', 7], ['All others', 82]], 'umbrella')),
      motion: 'forward'
    },
    {
      title: 'Four examples, one update',
      text: 'Usually the program checks predictions throughout a group of examples called a <strong>batch</strong>. It combines the results to update the weights once. Each dot stands for a token. Four examples with seven tokens each give us 28 tokens in one step.',
      view: batch + model('update', 'Combined feedback') + side('One step', '<strong>28</strong> tokens<strong>1</strong> update'),
      motion: 'backward'
    },
    {
      title: 'Zoom out to 100,000 steps',
      text: 'Keep that little batch size and give the model a fresh batch each step. After 100,000 updates, it’s processed 400,000 examples. Some could be repeats. Each lit square stands for 10,000 updates.',
      view: scale(100000)
    },
    {
      title: 'Now take it to 1,000,000 steps',
      text: 'Ten times as many steps takes about ten times the work with the same model and batch size. These are made-up milestones. There’s no magic number of steps that guarantees a good answer.',
      view: scale(1000000)
    },
    {
      title: 'Save what the model learned',
      text: 'Across lots of different writing, the model can pick up connections between rain, walks and umbrellas. Teams test it on text they held back and often train it further on examples of answering questions. Let’s save the resulting weights and ask it something new.',
      view: side('Training data', rain + 'Many examples') + model('trained', 'Saved weights') + side('Ready to use', umbrella + 'Trained model'),
      motion: 'forward'
    }
  ];

  const input = side('Your prompt', rain + prompt);
  const first = [['Take', 60], ['Bring', 25], ['All others', 15]];
  const nextTokens = [
    {
      title: 'Choose the first token',
      text: 'Let’s use a simple rule and pick the most likely token each time. “Take” wins this round. Some apps draw from the choices at random, giving the more likely ones better odds. You could ask again and get “Bring” instead.',
      choices: first
    },
    {
      title: 'Add “Take” to the context',
      text: 'The model now has your question and the start of its own reply. It calculates a fresh set of chances. “An” wins this time, so the reply grows to “Take an.” Check the numbers under the layers. The weights haven’t moved.',
      choices: [['an', 53], ['a', 39], ['All others', 8]]
    },
    {
      title: 'What comes after “Take an”?',
      text: '“Umbrella” fits both the rain in your question and the “an” in the reply. If the last token had been “a,” the model might have favored “raincoat” instead. Each choice changes what’s likely to come next.',
      choices: [['umbrella', 84], ['extra', 7], ['All others', 9]]
    },
    {
      title: 'Even the period takes a turn',
      text: 'The reply could keep going with “and a jacket.” Here the model gives a period the best chance, so the program adds it to the reply.',
      choices: [['.', 72], ['and', 19], ['All others', 9]]
    },
    {
      title: 'Know when to stop',
      text: 'A period could just as easily lead to another sentence. This time the model picks a special token that tells the program the reply is finished. You don’t see that token in the answer.',
      choices: [['End', 90], ['You', 6], ['All others', 4]]
    }
  ];

  function replyThrough(count, highlight = false) {
    return nextTokens.slice(0, count).map((turn, i) => {
      const word = turn.choices[0][0];
      const space = i && word !== '.' ? ' ' : '';
      return space + (highlight && i === count - 1 ? `<span>${word}</span>` : word);
    }).join('');
  }

  const answering = [
    {
      title: 'Ask the trained model a question',
      text: 'The text you send is called a <strong>prompt</strong>. This time there’s no answer hidden at the end for the computer to check. The model uses the weights saved during training to build a reply. This is called <strong>inference</strong>.',
      view: input + trained + side('Reply', '<span class="blank">?</span>')
    },
    {
      title: 'Turn the question into numbers',
      text: 'A <strong>tokenizer</strong> splits the prompt into tokens and looks up a number for each one. Think of it as a dictionary with numbered entries. Here “raining” is entry 805. The number just identifies the piece of text.',
      view: side('Tokens and IDs', pieces(question, ids)) + trained + side('One entry', rain + '805 = raining'),
      motion: 'forward'
    },
    {
      title: 'Use the whole question',
      text: 'The text available to the model is its <strong>context</strong>. Inside each layer, a calculation called <strong>attention</strong> lets information from earlier tokens influence later ones. Here “raining” and “walk” help narrow down what you mean by “take.”',
      view: side('Context', pieces(question, [], ['raining', 'walk', 'take'])) +
        trained + side('First token?', '<span class="blank">?</span>'),
      motion: 'forward'
    },
    {
      title: 'Look at the possibilities',
      text: 'The model gives “Take” a 60% chance of coming first. That’s an estimate of how likely this piece of text is to come next. It tells you nothing about the chance of rain.',
      view: input + trained + side('First token', odds(first)),
      motion: 'forward'
    },
    ...nextTokens.map(({ title, text, choices }, i) => ({
      title, text,
      view: side('Context', prompt + `<span class="reply">${replyThrough(i, true) || '…'}</span>`) +
        trained + side('Next token', odds(choices, choices[0][0]) + `<small>Picked “${choices[0][0]}”</small>`),
      motion: 'forward'
    })),
    {
      title: 'You get a reply',
      text: 'The program turns the chosen tokens back into text. The model learned from examples during training. On this walk, you supplied the weather. If you’d said it was sunny, the same weights could have produced a suggestion to take a hat.',
      view: input + trained + side('Your reply', umbrella + replyThrough(4)),
      motion: 'forward'
    }
  ];

  const scenes = [...training, ...answering];
  const last = scenes.length - 1;
  let current = 0;
  let playing = false;
  let timeout;
  let started;
  let remaining;
  let rate = Number(speed.value);

  function controls() {
    play.querySelector('span').textContent = playing ? 'Pause' : current === last ? 'Replay' : 'Play';
    play.querySelector('path').setAttribute('d', playing ? 'M4 2h4v16H4zM12 2h4v16h-4z' : 'M4 2 18 10 4 18Z');
    for (const animation of stage.getAnimations({ subtree: true })) {
      animation.playbackRate = rate;
      if (!playing && remaining < duration()) animation.pause();
      else if (animation.playState === 'paused') animation.play();
    }
  }

  function duration() {
    return Math.max(6500, scenes[current].text.split(' ').length * 265);
  }

  function schedule() {
    started = performance.now();
    timeout = setTimeout(() => show(current + 1), remaining / rate);
  }

  function pause() {
    if (!playing) return;
    clearTimeout(timeout);
    remaining = Math.max(0, remaining - (performance.now() - started) * rate);
    playing = false;
    controls();
  }

  function show(index) {
    current = index;
    const scene = scenes[current];
    const inTraining = current < training.length;
    byId('train').setAttribute('aria-pressed', inTraining);
    byId('ask').setAttribute('aria-pressed', !inTraining);
    byId('count').textContent = `Scene ${current + 1} of ${scenes.length}`;
    stage.className = scene.motion || '';
    stage.innerHTML = scene.view;
    byId('title').textContent = scene.title;
    byId('explanation').innerHTML = scene.text;
    seek.value = current + 1;
    seek.setAttribute('aria-valuetext', `${byId('count').textContent}, ${scene.title}`);
    seek.style.setProperty('--progress', `${current / last * 100}%`);
    byId('back').setAttribute('aria-disabled', current === 0);
    byId('next').setAttribute('aria-disabled', current === last);
    remaining = duration();
    if (current === last) playing = false;
    if (playing) schedule();
    controls();
  }

  function jump(index) {
    if (index < 0 || index > last) return;
    pause();
    show(index);
  }

  byId('train').onclick = () => jump(0);
  byId('ask').onclick = () => jump(training.length);
  byId('reset').onclick = () => jump(0);
  byId('back').onclick = () => jump(current - 1);
  byId('next').onclick = () => jump(current + 1);
  seek.max = scenes.length;
  seek.oninput = () => jump(Number(seek.value) - 1);
  play.onclick = () => {
    if (playing) return pause();
    if (current === last) show(0);
    if (current === 0) stage.classList.add('started');
    playing = true;
    controls();
    schedule();
  };
  speed.onchange = () => {
    const resume = playing;
    pause();
    rate = Number(speed.value);
    playing = resume;
    if (playing) schedule();
    controls();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  show(0);
  player.hidden = false;

  const compare = byId('compare');
  const blocks = compare.querySelector('.blocks');
  const output = compare.querySelector('output');
  function estimate() {
    const tokens = Number(byId('tokens').value) * Number(byId('steps').value);
    const work = Number(byId('weights').value) * tokens;
    blocks.innerHTML = '<i></i>'.repeat(work);
    blocks.style.setProperty('--columns', work > 200 ? 50 : 20);
    const label = work === 1 ? 'Starting run' : `About ${work.toLocaleString('en-US')}× the work`;
    output.innerHTML = `${label}<small>${tokens === 100 ? '1 trillion' : tokens * 10 + ' billion'} tokens in all</small>`;
  }
  compare.onchange = estimate;
  compare.onreset = () => requestAnimationFrame(estimate);
  estimate();
  compare.hidden = false;
})();
