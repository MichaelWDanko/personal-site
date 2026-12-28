(() => {
  const contents = document.querySelector('#contents');
  document.addEventListener('click', event => {
    if (!contents.contains(event.target) || event.target.closest('a')) contents.open = false;
  });
  document.addEventListener('focusin', event => {
    if (!contents.contains(event.target)) contents.open = false;
  });
  contents.addEventListener('keydown', event => {
    if (event.key === 'Escape' && contents.open) {
      contents.open = false;
      contents.querySelector('summary').focus();
    }
  });

  // The HTTP phone preview may not have access to the Clipboard API.
  async function copyLink(url, button) {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      // WebKit requires a selection. Keep it by the heading to avoid scrolling.
      const focused = document.activeElement;
      const input = document.createElement('input');
      input.className = 'copy-source';
      input.readOnly = true;
      input.value = url;
      button.after(input);
      try {
        input.focus({ preventScroll: true });
        input.select();
        return document.execCommand('copy');
      } catch {
        return false;
      } finally {
        input.remove();
        focused?.focus({ preventScroll: true });
      }
    }
  }

  const linkTemplate = document.querySelector('#copy-heading-link');
  const copyStatus = document.querySelector('#copy-status');
  let copiedButton;
  let resetCopy;
  for (const heading of document.querySelectorAll('.lesson :is(h1, h2, h3, h4)')) {
    // Reuse the heading, section or page ID so links survive copy edits.
    const id = heading.closest('[id]').id;
    const label = heading.textContent.trim();
    const button = linkTemplate.content.firstElementChild.cloneNode(true);
    heading.classList.add('linked-heading');
    heading.setAttribute('aria-label', label);
    button.setAttribute('aria-label', `Copy link to ${label}`);
    button.addEventListener('click', async () => {
      const url = new URL(location.href);
      url.hash = id;
      const copied = await copyLink(url.href, button);
      clearTimeout(resetCopy);
      copiedButton?.classList.remove('copied');
      copyStatus.textContent = '';
      if (!copied) {
        window.prompt('Copy this link', url.href);
        return;
      }
      copiedButton = button;
      button.classList.add('copied');
      copyStatus.textContent = `Copied link to ${label}`;
      resetCopy = setTimeout(() => {
        button.classList.remove('copied');
        copyStatus.textContent = '';
      }, 1800);
    });
    heading.append(button);
  }

  // Each option is a multiple of the starting run, which processes 10 billion tokens.
  const compare = document.querySelector('#compare');
  const output = compare.querySelector('output');
  function estimate() {
    const { weights, tokens, steps } = compare.elements;
    const volume = Number(tokens.value) * Number(steps.value);
    const work = Number(weights.value) * volume;
    const label = work === 1 ? 'Starting run' : `About ${work.toLocaleString('en-US')}× the work`;
    const total = volume === 100 ? '1 trillion' : `${volume * 10} billion`;
    output.innerHTML = `${label}<small>${total} tokens in all</small>`;
  }
  compare.addEventListener('change', estimate);
  compare.addEventListener('reset', () => requestAnimationFrame(estimate));
  compare.hidden = false;
  estimate();

  // Each illustration lives with its explanation until there is room to pin it.
  const transformer = document.querySelector('#layers-and-attention');
  const diagram = transformer.querySelector('.architecture');
  const stack = diagram.querySelector('.stages');
  const slots = [...transformer.querySelectorAll('figure[data-visual]')];
  const stages = slots.map(figure => figure.querySelector('.stage'));
  const headings = [...transformer.querySelectorAll('[data-step]')];
  const startingSheet = transformer.querySelector('.layer-start .token-sheet');
  transformer.querySelector('.layer-sheets').prepend(startingSheet.cloneNode(true));

  // Use the same six components for the lookup result and the weighted sum inputs.
  const parseCell = cell => Number(cell.textContent.replace('−', '-'));
  const decimal = (value, places) => value.toFixed(places).replace('-', '−');
  const vector = row => [...row.querySelectorAll('th ~ td')].map(parseCell);
  // The earlier embedding table shows three rows. Supply the other two for this example.
  const embeddings = new Map([
    ['42', [0.10, 0.06, -0.08, 0.04, 0.09, 0.12]], // It’s
    ['9', [-0.11, 0.08, 0.03, 0.06, 0.07, 0.02]]  // period
  ]);
  for (const row of document.querySelectorAll('.lookup [data-token-id]')) {
    embeddings.set(row.dataset.tokenId, vector(row));
  }
  const tokens = [...startingSheet.querySelector('tbody').rows].map(row => {
    const id = row.dataset.tokenId;
    const embedding = embeddings.get(id);
    const inputs = vector(row);
    // The starting sheet fixes each sum, so the difference is the position component.
    const positionVector = inputs.map((value, col) => value - embedding[col]);
    return { label: row.querySelector('th').textContent, id, embedding, positionVector, inputs };
  });
  const lookup = transformer.querySelector('.lookup-values');
  const detail = transformer.querySelector('.lookup-detail');
  const announcement = transformer.querySelector('.announcement');
  const lookupChoices = transformer.querySelector('.lookup-step .token-strip');
  lookupChoices.classList.add('value-choices');
  lookupChoices.setAttribute('role', 'group');
  lookupChoices.setAttribute('aria-label', 'Choose a token to see its temporary vector');
  const groups = transformer.querySelectorAll('.value-choices');
  const ordinals = ['first', 'second', 'third', 'fourth', 'fifth'];
  const example = transformer.querySelector('.weight-step');
  const weights = [...example.querySelectorAll('tbody tr')].map(row => parseCell(row.cells[3]));

  function selectToken(index, source) {
    const { label, id, embedding, positionVector, inputs } = tokens[index];
    const position = index + 1;
    for (const group of groups) {
      group.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', i === index));
    }

    const name = label === '.' ? 'the period' : `“${label}”`;
    detail.textContent = `${label === '.' ? 'The period' : name} is ${ordinals[index]} and has ID ${id}.`;
    lookup.setAttribute('aria-label', `Adding the embedding for ${name} to the vector for position ${position}`);
    lookup.rows[0].querySelector('span').textContent = 'row ' + id;
    lookup.rows[1].querySelector('span').textContent = 'row ' + position;
    [embedding, positionVector, inputs].forEach((values, row) => {
      values.forEach((value, col) => {
        lookup.rows[row].cells[col + 1].textContent = decimal(value, 2);
      });
    });

    const products = inputs.map((value, col) => value * weights[col]);
    const total = products.reduce((sum, product) => sum + product, 0);
    example.querySelector('caption').textContent = `Story position ${position} · ${inputs.length} values per vector`;
    example.querySelectorAll('tbody tr').forEach((row, i) => {
      row.cells[1].textContent = decimal(inputs[i], 2);
      row.cells[5].textContent = decimal(products[i], 3);
    });
    example.querySelector('tfoot th').textContent = 'Sum for ' + name;
    example.querySelector('tfoot td').textContent = decimal(total, 2);

    // Announce only the calculation the reader chose, even when both tables update.
    if (source) {
      announcement.textContent = source === lookupChoices
        ? `${detail.textContent} Temporary vector, ${inputs.map(value => decimal(value, 2)).join(', ')}.`
        : `Weighted sum for ${name}, ${decimal(total, 2)}.`;
    }
  }

  for (const choices of groups) {
    tokens.forEach(({ label }, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      if (label === '.') button.setAttribute('aria-label', 'Period');
      button.addEventListener('click', () => selectToken(index, choices));
      // Keep the story positions underneath the buttons in the lookup step.
      if (choices === lookupChoices) choices.children[index].querySelector('b').replaceWith(button);
      else choices.append(button);
    });
    choices.hidden = false;
  }
  selectToken(tokens.length - 1);
  for (const hint of transformer.querySelectorAll('.choice-hint')) hint.hidden = false;
  const controls = diagram.querySelector('.step-controls');
  const [back, next] = controls.querySelectorAll('button');
  const progress = controls.querySelector('.progress');
  const hasColumns = () => getComputedStyle(diagram.parentElement).display === 'grid';
  let current = -1;
  let tracking = false;
  let pinTop = 0;
  let pendingFrame = 0;

  function showStage(index, manual = false) {
    if (index === current) return;
    const step = stages[index];
    stages[current]?.classList.remove('current');
    current = index;
    step.classList.add('current');
    if (manual && index === 0 && document.activeElement === back) next.focus({ preventScroll: true });
    back.disabled = index === 0;
    next.textContent = index === stages.length - 1 ? 'Restart' : 'Next →';
    progress.textContent = `${index + 1} of ${stages.length}`;
    announcement.textContent = manual ? `Step ${progress.textContent}. ${step.innerText}` : '';
  }

  function goToStep(index) {
    // Keep the clicked control in place, including when the final passage is short.
    const end = transformer.getBoundingClientRect().bottom - diagram.offsetHeight;
    const top = Math.min(headings[index].getBoundingClientRect().top, end);
    window.scrollBy({ top: top - pinTop, behavior: 'instant' });
    showStage(index, true);
  }

  // On smaller screens the controls navigate the text and illustration together.
  function goToHeading(index) {
    const heading = headings[index];
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  slots.forEach((slot, index) => {
    const navigation = controls.cloneNode(true);
    const [previous, forward] = navigation.querySelectorAll('button');
    previous.disabled = index === 0;
    previous.addEventListener('click', () => goToHeading(index - 1));
    forward.textContent = index === slots.length - 1 ? 'Restart' : 'Next →';
    forward.addEventListener('click', () => goToHeading((index + 1) % slots.length));
    navigation.querySelector('.progress').textContent = `${index + 1} of ${slots.length}`;
    slot.append(navigation);
  });

  function followText() {
    pendingFrame = 0;
    // A scroll frame can run after the columns have stacked but before resize fires.
    if (!tracking || !hasColumns()) return;
    // Change steps as the heading enters the upper third of the pinned diagram.
    const readingLine = pinTop + diagram.offsetHeight / 3;
    let index = 0;
    while (index + 1 < headings.length && headings[index + 1].getBoundingClientRect().top <= readingLine) {
      index++;
    }
    showStage(index);
  }

  function setTracking(enabled) {
    if (tracking === enabled) return;
    tracking = enabled;
    transformer.classList.toggle('tracking', tracking);
    // Move the same elements so the two token pickers retain their selection.
    if (tracking) stack.append(...stages);
    else slots.forEach((slot, index) => slot.prepend(stages[index]));
  }

  function updateLayout() {
    pinTop = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    const focused = document.activeElement;
    setTracking(hasColumns());
    // Measure the tallest step in the actual column before deciding whether it fits.
    if (tracking && diagram.offsetHeight + pinTop + 16 > window.innerHeight) setTracking(false);
    followText();
    if (focused !== document.activeElement && transformer.contains(focused)) {
      focused.focus({ preventScroll: true });
    }
  }

  back.addEventListener('click', () => goToStep(current - 1));
  next.addEventListener('click', () => goToStep((current + 1) % stages.length));
  showStage(0);
  updateLayout();
  // Pinned diagrams share a screen position. Scroll to the matching passage
  // so the linked diagram is visible even when it was an inactive step.
  function followDiagramLink() {
    if (!tracking || !location.hash) return;
    const index = stages.findIndex(stage => stage.querySelector('h4').id === location.hash.slice(1));
    if (index !== -1) goToStep(index);
  }
  window.addEventListener('load', () => requestAnimationFrame(followDiagramLink));
  window.addEventListener('hashchange', followDiagramLink);
  window.addEventListener('scroll', () => {
    if (tracking && !pendingFrame) pendingFrame = requestAnimationFrame(followText);
  }, { passive: true });
  window.addEventListener('resize', updateLayout);
  if ('ResizeObserver' in window) {
    // Switching layouts changes the text column’s height. Apply that change
    // outside the observer callback so it can measure the new size next frame.
    const layout = new ResizeObserver(() => requestAnimationFrame(updateLayout));
    layout.observe(diagram);
    layout.observe(transformer);
  }

  // Draw a fixed sample of the weights. The table also works without JavaScript.
  function layers() {
    const panes = [0, 1, 2].map(layer => {
      const cells = Array.from({ length: 63 }, (_, i) => {
        const x = 10 + (i % 7) * 12;
        const y = 10 + Math.floor(i / 7) * 13;
        const highlighted = i === [31, 16, 40][layer];
        const intensity = .15 + .8 * Math.abs(Math.sin((layer * 63 + i + 17) ** 2));
        return `<rect x="${x}" y="${y}" width="8" height="9" rx="1.7"
          opacity="${highlighted ? 1 : intensity.toFixed(2)}" ${highlighted ? 'class="sample"' : ''}/>`;
      }).join('');
      return `<g transform="translate(${75 + layer * 145} 34) skewY(-16)">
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

  document.querySelector('#layers').innerHTML = layers();

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: .35 });
    document.querySelectorAll('.network, .attention, figure.odds, .architecture, figure[data-visual]').forEach(figure => observer.observe(figure));
  }
})();
