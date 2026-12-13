type FetchedData = {
  source: "demo-api";
  items: number[];
  fetchedAt: string;
};

function fetchData(): FetchedData {
  return {
    source: "demo-api",
    items: [1, 2, 3],
    fetchedAt: new Date().toISOString(),
  };
}

function processData(data: FetchedData) {
  if (!data || !Array.isArray(data.items) || !data.items.every(Number.isFinite)) {
    throw new TypeError("processData expected an array of finite numbers.");
  }
  const result = data.items.map((item) => item * 2);
  return { result, total: result.reduce((sum, item) => sum + item, 0) };
}

async function main() {
  const rawData = fetchData();
  const [summary, data] = await Promise.all([
    Promise.resolve(`Summary: Found ${rawData.items.length} items.`),
    Promise.resolve(processData(rawData)),
  ]);
  const output = {
    status: "completed",
    summary,
    data,
    fetchedAt: rawData.fetchedAt,
    completedAt: new Date().toISOString(),
    execution: "github-actions",
  };
  console.log(JSON.stringify(output, null, 2));
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
