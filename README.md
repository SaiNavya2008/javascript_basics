var, let and const in JavaScript

In JavaScript, var, let, and const are used to declare variables (containers that store data). The difference is how they handle changes and where they can be accessed.

1. var
- Old way of declaring variables.
- Allows changing and redeclaring values.
- Function-scoped.

javascript
var age = 18;
age = 20;
console.log(age); // 20


2. let
- Used when a variable's value may change.
- Allows reassignment but not redeclaration in the same scope.
- Block-scoped.

javascript
let score = 50;
score = 90;
console.log(score); // 90

3. const
- Used when a variable should not be reassigned.
- Does not allow reassignment or redeclaration.
- Block-scoped.
- Must be initialized when declared.

javascript
const name = "Navya";
console.log(name); // Navya
