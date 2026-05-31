# swite-plugin-react

> React support for [Swite](https://github.com/kibologic/swite) — the SwissJS build tool.

**Status: In development.** This package is a stub. Star the repo to follow progress.

## What it will do

- Transform `.tsx` and `.jsx` files with the React JSX transform
- Enable React Fast Refresh in the Swite dev server
- Configure `react-dom` for production bundling

## Planned usage

```js
import { createServer } from '@kibologic/swite';
import { reactPlugin } from 'swite-plugin-react';

const server = await createServer({
  plugins: [reactPlugin()],
});
```

## Related

- [Swite](https://github.com/kibologic/swite) — the build tool
- [SwissJS](https://github.com/kibologic/swiss-lib) — the primary framework for Swite
- [swite-plugin-vue](https://github.com/kibologic/swite-plugin-vue) — Vue 3 support
