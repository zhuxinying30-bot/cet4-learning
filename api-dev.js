// Vite dev-mode API handler — mimics Vercel serverless functions locally
// In production, Vercel runs api/*.js directly

// Map URL paths to their handlers (lazy-loaded to avoid bundling into client)
const routeFiles = {
  "/api/generate-words": "./api/generate-words.js",
};

function buildResponse(res) {
  let statusCode = 200;
  let responseBody = null;
  return {
    _res: res,
    status(code) { statusCode = code; return this; },
    json(data) {
      responseBody = data;
      res.statusCode = statusCode;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(responseBody));
    },
  };
}

export default function apiDevPlugin() {
  return {
    name: "api-dev",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const file = routeFiles[req.url];
        if (!file) return next();

        // Parse body for POST requests
        let body = {};
        if (req.method === "POST") {
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(chunk);
          }
          const raw = Buffer.concat(chunks).toString();
          try { body = JSON.parse(raw); } catch { body = {}; }
        }

        try {
          const { default: handler } = await import(file);
          await handler({ method: req.method, body }, buildResponse(res));
        } catch (err) {
          console.error("api-dev error:", err);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: err.message }));
        }
      });
    },
  };
}
