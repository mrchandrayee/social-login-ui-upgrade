# Social Login UI Upgrade

A responsive, runnable recreation of the social login comparison shown in the supplied video.

## UI included
- Basic Social Login card with Google, Apple and Facebook options.
- Premium Social Login card with refined borders, shadows, hover motion and arrow affordances.
- Phone or email sign-in action.
- Responsive two-column desktop / single-column mobile layout.
- Accessible focus states and a live status toast.
- Plain HTML, CSS and JavaScript. No dependencies or build step.

## Run
Open `index.html` in a modern browser, or start a local server:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Structure
```text
social-login-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Authentication status
This is a front-end UI demo. Provider buttons demonstrate selection and display a message; they do not authenticate users. To enable real sign-in, add OAuth applications and server-side callback/session handling for Google, Apple and Facebook. Never place provider client secrets in browser JavaScript.

## Source fidelity
The video shows code panels, but the source text is too small to transcribe reliably character-for-character. This project reconstructs the visible interface and interactions; it is not represented as an exact copy of the video's original source.
