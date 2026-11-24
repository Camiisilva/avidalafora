# A VIDA LÁ FORA — PART 1
## RESTORE PLAYER MOVEMENT

Work ONLY on restoring the existing player movement system.

IMPORTANT: Do not redesign the game, change its visual style, generate new assets or modify unrelated screens.

### 1. Inspect
- Find the existing player controller.
- Inspect keyboard input handling.
- Check camera follow behavior.
- Check collisions and physics.
- Check character animation states.
- Identify why the character stopped moving.
- Check whether UI elements are blocking keyboard input.

### 2. Fix
Restore the original movement system.

Controls:
- W / Arrow Up: forward.
- S / Arrow Down: backward.
- A / Arrow Left: left.
- D / Arrow Right: right.

Preserve the original control scheme if it differs.

Ensure:
- Smooth movement.
- Correct idle animation.
- Walking animation while moving.
- Camera follows the character.
- Collision detection works.
- Interactive objects remain accessible.

### 3. Restrictions
- Do not replace the entire movement system unnecessarily.
- Do not change the map.
- Do not change character models.
- Do not change the main menu.
- Do not modify the story.
- Do not delete existing functionality.
- Do not reset saved progress.

### 4. Verification
Test the actual playable environment.

The task is complete ONLY when the player can walk, stop, turn and interact normally.

Fix the existing implementation instead of creating a separate demonstration.

**Do not modify anything outside this task.**