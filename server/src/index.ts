import { env } from './lib/env.js';
import { createApp } from './app.js';

const app = createApp();

app.listen(env.port, () => {
  console.log(`SplitMate server listening on http://localhost:${env.port}`);
});
