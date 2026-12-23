# AudioPlayer

Plays one audio file with position and speed controls.

Contract: [audio-player.contract.json](./audio-player.contract.json). Examples: [audio-player.examples.tsx](./audio-player.examples.tsx).

## Use when
- Listening to a recording inside a screen: a voice sample, a narrated text.

## Avoid
- Video, playlists or background music the user does not control.

## Rules
- Give every label as translated text.
- Never start sound by itself unless the user asked for it (`autoPlay` after a choice they made).
- Keep the text of what is said available next to the player.
- To keep the same speed from one file to the next, hold it in your screen and pass `speed` and `onSpeedChange`.

## Accessibility
- The player is a group named by `label`; every control is a button or a native range.
- The position is announced as elapsed and total time.
- A file that cannot be played is announced as an alert.
