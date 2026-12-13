# Hollywood Render Workflows

A standalone Render Workflows service, isolated from the Candy-AI web/API application.

## Local validation

```bash
npm install
npm run typecheck
render workflows dev -- npm run workflows:start
```

In a second terminal, use the Render CLI to list registered flows/tasks and run the local workflow. Do not run this workflow against production data during the smoke test.

## Deployment

Render service root directory: `workflows`

- Runtime: Node
- Build command: `npm install --no-audit --no-fund`
- Start command: `npm run workflows:start`
- Region: Oregon

The initial workflow is a self-contained demonstration. It does not read or write Supabase, does not use the OpenAI key, and does not change Candy-AI or Snapp Social data. Integrate real application events only after the workflow passes a live smoke test and its data contract is reviewed.
