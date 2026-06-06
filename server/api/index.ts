// Vercel serverless function entry point.
// Wraps the Express app so every request to the server project is handled
// by `src/index.ts`. Local development is unaffected — `npm run dev` still
// boots Express on PORT 5000 via src/index.ts.
import app from '../src/index';

export default app;
