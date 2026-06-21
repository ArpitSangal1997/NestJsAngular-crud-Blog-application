/**
 * Replaces the API URL in environment.prod.ts at build time.
 * Set API_URL env var before building (Netlify/Render/Vercel).
 *
 * Example:
 *   API_URL=https://storyhub-api.onrender.com/api/v1 npm run build:prod
 */
const fs = require('fs');
const path = require('path');

const apiUrl = process.env.API_URL || 'https://storyhub-api.onrender.com/api/v1';
const envFile = path.join(__dirname, '../frontend/src/environments/environment.prod.ts');

const content = `export const environment = {
  production: true,
  apiUrl: '${apiUrl}'
};
`;

fs.writeFileSync(envFile, content, 'utf8');
console.log(`✓ environment.prod.ts updated → apiUrl: ${apiUrl}`);
