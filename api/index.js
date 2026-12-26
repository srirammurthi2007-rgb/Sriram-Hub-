const app = require('../server');

// Vercel serverless entry point. vercel.json rewrites requests here so the
// Express app serves the API and the static storefront from public/.
module.exports = app;
