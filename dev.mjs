// Local dev: Vite + api/ folder ek hi server par
import { createServer, loadEnv } from "vite";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

Object.assign(process.env, loadEnv("development", process.cwd(), ""));

const api = {
  name: "local-api",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const url = new URL(req.url, "http://localhost");
      if (!url.pathname.startsWith("/api/")) return next();
      res.status = (code) => ((res.statusCode = code), res);
      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      };
      const file = join(process.cwd(), url.pathname + ".js");
      if (url.pathname.includes("..") || !existsSync(file))
        return res.status(404).json({ error: "API route not found." });
      req.query = Object.fromEntries(url.searchParams);
      try {
        // Vercel jaisa req.body: warna login, AI aur Groq key ko khali data milta hai
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        req.body = Buffer.concat(chunks).toString("utf8");
        const mod = await import(pathToFileURL(file).href);
        await mod.default(req, res);
      } catch (e) {
        console.error(e);
        if (!res.writableEnded) res.status(500).json({ error: e.message });
      }
    });
  },
};

const server = await createServer({ plugins: [api] });
await server.listen();
server.printUrls();
