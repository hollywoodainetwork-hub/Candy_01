import {
  flow,
  task,
  type FlowContext,
  type TaskContext,
} from "@renderinc/sdk/workflows";

type FetchedData = {
  source: "demo-api";
  items: number[];
  fetchedAt: string;
};

type ProcessedData = {
  result: number[];
  total: number;
};

const fetchData = task(
  { name: "fetchData" },
  async (_ctx: TaskContext): Promise<FetchedData> => {
    // Replace this deterministic demo payload with an authenticated API call
    // when a real data source is connected.
    return {
      source: "demo-api",
      items: [1, 2, 3],
      fetchedAt: new Date().toISOString(),
    };
  },
);

const processData = task(
  { name: "processData" },
  async (_ctx: TaskContext, data: FetchedData): Promise<ProcessedData> => {
    if (!data || !Array.isArray(data.items) || !data.items.every(Number.isFinite)) {
      throw new TypeError("processData expected an array of finite numbers.");
    }

    const result = data.items.map((item) => item * 2);
    return {
      result,
      total: result.reduce((sum, item) => sum + item, 0),
    };
  },
);

export const researchWorkflow = flow(
  { name: "researchWorkflow" },
  async (ctx: FlowContext) => {
    const rawData = await ctx.invoke(fetchData, []);

    // Durable sleep: Render suspends the flow without holding compute.
    await ctx.sleep("5s");

    // The summary step and isolated processing task can run concurrently.
    const [summary, finalResult] = await Promise.all([
      ctx.step("step-generate-summary", () =>
        `Summary: Found ${rawData.items.length} items.`,
      ),
      ctx.invoke(processData, [rawData]),
    ]);

    return {
      status: "completed" as const,
      summary,
      data: finalResult,
      completedAt: await ctx.step("step-completed-at", () =>
        new Date().toISOString(),
      ),
    };
  },
);
