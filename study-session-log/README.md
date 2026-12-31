# New thing to learn — browser localStorage

# Study Session Log

A small web app for recording study sessions. It stores your entries in the browser so they remain after a refresh.

## Run locally

Open index.html in a modern browser. For a local server, run `python -m http.server 8000` in this folder and open http://localhost:8000.

## Use

Enter a subject, date and number of minutes, then select Add session. The summary shows total minutes and the number of sessions. Use Remove to delete an individual entry.

## Files

- index.html — page structure
- styles.css — responsive styles
- app.js — form handling, display and localStorage

## Storage

Entries stay in the current browser and are not synced across devices. Clearing browser data removes them. If storage is unavailable, the app shows a notice and keeps entries for the current page session.

## Checks

Add two sessions, refresh the page and verify the entries remain. Remove one and refresh again. Try submitting an empty subject or an invalid duration.

Implementation and documentation prepared with OpenAI Codex assistance.

## Automated checks

With Node.js installed, run `node --test tests.cjs` in this folder. The tests cover persistence, removal and undo, invalid entries, and unavailable browser storage.
