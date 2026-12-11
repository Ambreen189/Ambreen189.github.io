# Wizarding Duel — Website Game

A browser-based, turn-based fantasy duel inspired by the user's Java battle assignment.

## Run the game
1. Open this folder in VS Code.
2. Open `index.html` with the VS Code **Live Server** extension (recommended).
3. Click **Begin Your Journey**, choose a wizard, weapon, and protection, then fight.
4. Use the Music control to enable/disable synthesized ambient tones and spell sounds.

Because the JavaScript uses ES modules, run through a local server rather than opening the HTML file directly.

## Project structure
- `index.html` — game screens and layout
- `css/` — main styling, animations, responsive layout
- `js/wizard/` — wizard classes
- `js/magicweapon/` — weapon classes
- `js/protection/` — protection classes
- `js/battle/` — combat system and enemy AI
- `js/utility/` — audio, UI, and configuration helpers

## Notes
The artwork is currently created with CSS shapes, gradients, lighting, and animation so the project works without downloading image assets. Google Fonts require an internet connection. The browser-generated sound effects are original synthesized tones, not commercial music.

This website is a separate JavaScript implementation. Keep the original Java assignment source in a separate `original-java/` folder when you add it. Review and compare the JavaScript battle calculations with your instructor's Java version before submission.
