# Lab 5 Notes

## Predictions (Task 1)

| Section | Output |
|---|---|
| A1 | 84 |
| A2 | B |
| A3 | false |
| B1 | CIT331 Quiz |
| B2 | CIT331 Midterm |
| B3 | CIT331 Lab (late, bonus) |
| B4 | 60 |
| C1 | 101 |
| C2 | 102 |
| C3 | 1 |
| C4 | true |
| C5 | false |
| D1 | round 0 |
| D2 | round 1 |
| D3 | round 2 |
| D5 | this runs first |
| D4 | this runs later |
## Objects and JSON (Task 2)

1. G2 and G3 look similar. Why did only G3 change the original object?

G2 creates a separate copy using spread, so the original object does not change. G3 assigns the same object to another variable, so changing it also changes the original.

2. Why is F2 undefined, and how would you fix it?

F2 is undefined because an arrow function does not have its own `this`. I can fix it by using a normal method instead of an arrow function.

3. When is ?? better than || ?

The ?? operator is better when 0 or an empty string is a valid value because it only replaces null or undefined.

4. Which error name did JSON.parse produce for single-quoted text?

It produced a SyntaxError.

5. localStorage can only keep text. How do JSON.stringify and JSON.parse solve this?

JSON.stringify converts an object into text, and JSON.parse converts that text back into an object.
## Task 7: Debugging Log

| Bug | Problem | Fix |
|---|---|---|
| 1 | Arrow function did not return a value. | Added return through arrow expression. |
| 2 | Numbers were sorted alphabetically. | Used numeric sorting with `(a, b) => a - b`. |
| 3 | 50% was not counted as a pass. | Changed condition to `>= 50`. |
| 4 | Loop accessed an extra array position. | Changed `<=` to `<`. |
| 5 | Empty array caused an invalid average. | Added an empty-array check. |
| 6 | Filter changed IDs instead of comparing them. | Used `!==` for comparison. |
| 7 | Function returned undefined instead of names. | Used `map()` after `filter()`. |
| 8 | Original record was modified. | Used object spread to create a copy. |
| 9 | Invalid JSON caused an error. | Added try/catch and returned an empty array. |
| 10 | Course code regex accepted extra characters. | Added start and end anchors to the regex. |