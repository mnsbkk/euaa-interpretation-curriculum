# EUAA Interactive Simulations — Quick Setup

## 1. Moodle: Site administration → Appearance → Additional HTML → Before BODY is closed

Paste:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/mnsbkk/euaa-interpretation-curriculum@main/03_INTERACTIVE_SIMULATIONS/styles/sim-modal.css">

<script type="importmap">
{
  "imports": {
    "@popperjs/core": "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/esm/popper.min.js"
  }
}
</script>

<script type="module">
  import * as Bootstrap from 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.esm.min.js';
  window.bootstrap = Bootstrap;
</script>

<script src="https://cdn.jsdelivr.net/gh/mnsbkk/euaa-interpretation-curriculum@main/03_INTERACTIVE_SIMULATIONS/sim-modal.js"></script>
```

Then: Site administration → Development → Purge caches.

## 2. Each Moodle chapter: add a Text and media area (or HTML block)

Paste:

```html
<div data-euaa-sim
     data-sim-source="https://cdn.jsdelivr.net/gh/mnsbkk/euaa-interpretation-curriculum@main/03_INTERACTIVE_SIMULATIONS/chapters/4.1/questions.json"></div>
```

Replace `4.1` with the chapter folder name.

## 3. GitHub: `03_INTERACTIVE_SIMULATIONS/chapters/<chapter>/questions.json`

```json
{
  "chapter": "4.1",
  "title": "Communication and Language",
  "scenarios": [
    {
      "context": "Context shown to the learner.",
      "question": "The question?",
      "options": [
        { "text": "Option A", "correct": false },
        { "text": "Option B", "correct": true },
        { "text": "Option C", "correct": false }
      ],
      "feedback": "Explanation after answering."
    }
  ]
}
```

Rules: `scenarios` required; exactly one option per scenario has `"correct": true`.

## 4. GitHub files (already in repo)

- `03_INTERACTIVE_SIMULATIONS/sim-modal.js` — shared engine
- `03_INTERACTIVE_SIMULATIONS/styles/sim-modal.css` — shared styles

## 5. Caching

jsDelivr caches. To refresh during testing, append `?v=2` (bump as needed) to the JSON URL.

For production, pin a tag:

```
https://cdn.jsdelivr.net/gh/mnsbkk/euaa-interpretation-curriculum@v1.0/03_INTERACTIVE_SIMULATIONS/sim-modal.js
```
