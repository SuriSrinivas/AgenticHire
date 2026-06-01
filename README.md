# AI Recruitment Organization

Spec-driven multi-agent recruitment platform with a Next.js client and Express/MongoDB server.

## Structure

- `client/` - Next.js 15 App Router frontend
- `server/` - Express.js backend
- `specs/` - hiring, workflow, prompt, RAG, email, and system specifications

## Local Development

```bash
cd server
npm install
npm run dev
```

```bash
cd client
npm install
npm run dev
```

Optional services:

```bash
docker run -p 6333:6333 qdrant/qdrant
```
