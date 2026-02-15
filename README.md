# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

---

# Task Baddy

Task Baddy is a small Vue 3 + Vite single-file app for managing personal tasks. It stores tasks in `localStorage` and provides a simple UI for adding, completing, filtering, and deleting tasks.

**Quick features:**
- Add tasks (text field, max 100 chars)
- Mark tasks complete / incomplete
- Delete individual tasks
- Clear all completed tasks
- Filter tasks: All / Active / Completed
- Persistent storage using `localStorage` (`tasks` and `nextId` keys)

**Files of interest**
- `src/App.vue`: main application UI and logic
- `src/store/tasksStore.js`: localStorage helpers for saving/loading tasks

## Getting started

Prerequisites: Node.js (16+ recommended) and npm or Yarn.

Install dependencies:

```bash
npm install
# or
# yarn
```

Run the dev server:

```bash
npm run dev
# or
# yarn dev
```

Open http://localhost:5173 (Vite default) to view the app.

## Build for production

```bash
npm run build
# or
# yarn build
```

## Notes for GitHub
- This README is ready to display on GitHub. If you want CI, add a GitHub Actions workflow (e.g., `node` build/test).

## Contributing
- Fork the repo, create a branch, make changes, and open a pull request.

## License
Specify a license (e.g., MIT) or add one to the repository root.

