import { build } from './app.js';
const app = build();
const port = parseInt(process.env.PORT || '3000');
app.listen({ port }, (err) => {
  if (err) throw err;
  console.log(`Server listening on http://localhost:${port}`);
});