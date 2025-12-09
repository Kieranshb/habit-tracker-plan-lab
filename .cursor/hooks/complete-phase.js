/**
 * Hook: Complete Phase
 * Standardizes what happens when a phase is complete
 * 
 * Usage: This hook generates a prompt for phase completion workflow
 */

function completePhase(phase) {
  return `
When Phase ${phase} is complete, please:

1. **Run Tests**: Execute any existing tests to ensure functionality works correctly
   - If tests fail, fix issues before proceeding
   - If no tests exist, note this for future test coverage

2. **Update Plan**: Mark all tasks for Phase ${phase} as completed in @.cursor/plans/habit-tracker-mvp.md
   - Update checkbox status: [ ] → [x]
   - Add completion date if helpful

3. **Suggest Git Commit**: Propose a commit message following conventional commits:
   - Format: "feat: complete phase ${phase} - [brief description]"
   - Example: "feat: complete phase 1 - core MVP foundation with habit tracking"

4. **Ask for Continuation**: Before starting the next phase, ask:
   - "Phase ${phase} is complete. Would you like to proceed to Phase ${phase + 1}, or would you prefer to review/test the current implementation first?"
  `;
}

// Export for use in Cursor
module.exports = { completePhase };

