---
applyTo: '**'
---
# UI Instructions (React + Copilot)

## 1. Copilot Usage Rules

1. Every time Copilot generates code (after each prompt):
   - **Manually review the code** before using it.
   - Check:
     - Readability and clear naming.
     - No dead / unused code.
     - No duplicate logic that already exists in the project.
     - No unnecessary complexity.

2. If Copilot suggests a big/complex block:
   - Prefer to **split the task into smaller prompts**.
   - Generate small pieces and review each one.

3. Never commit Copilot-generated code **without** a quick code review.

---

## 2. UI & CSS Rules

1. **Allowed UI style systems:**
   - [ ] Material UI (MUI)
   - [ ] Bootstrap  

   > All styling must use **only** MUI components/styles or Bootstrap classes.

2. **Not allowed:**
   - No plain custom CSS files (unless absolutely required for a small fix).
   - No other UI libraries (Tailwind, Ant Design, etc.).
   - No inline styles except for very small, one-time cases.

3. **When styling components:**
   - Prefer MUI components (`Button`, `TextField`, `Grid`, etc.)  
     **or** Bootstrap classes (`btn`, `row`, `col`, `form-control`, etc.).
   - Keep the design **simple, clean, and consistent** across the app.

4. If Copilot suggests:
   - Plain CSS, Tailwind, or another UI library →  
     **Reject and regenerate** using MUI or Bootstrap.

---

## 3. Component & Code Conventions (Short)

- Use **functional components + hooks** only.
- Use **PascalCase** for component names (`TaskList`, `TaskForm`).
- Each component should do **one clear thing** (Single Responsibility).

---

## 4. Code Review Checklist (After Each Prompt)

After each Copilot prompt, before saving:

- [ ] Does the code follow **MUI/Bootstrap-only styling**?
- [ ] Is the component **small and focused**?
- [ ] Are names clear (`TaskList`, `handleSaveTask`, etc.)?
- [ ] Any unused imports / variables? Remove them.
- [ ] Any duplicated code that can be moved to a shared component?

