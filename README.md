# Call Your Congressperson Data

This project now includes a generated contacts dataset for currently serving U.S.
Members of Congress (House + Senate), including Washington office phone numbers.

## Generate contacts JSON

Run:

```bash
npm run generate:congress-contacts
```

This writes:

`src/data/congress-contacts.json`

The generator pulls from:

`https://unitedstates.github.io/congress-legislators/legislators-current.json`

## Use in React

```js
import contacts from './data/congress-contacts.json'

console.log(contacts.meta.totalMembers)
console.log(contacts.members[0].phone)
console.log(contacts.byState.CA)
```

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
