function parseFigmaUrl(input) {
  const url = new URL(input);
  const parts = url.pathname.split("/").filter(Boolean);
  const designIndex = parts.findIndex((part) => part === "design" || part === "file");

  if (designIndex === -1 || !parts[designIndex + 1]) {
    throw new Error("Khong tim thay file key trong link Figma.");
  }

  const fileKey = parts[designIndex + 1];
  const nodeIdParam = url.searchParams.get("node-id");

  if (!nodeIdParam) {
    throw new Error("Khong tim thay node-id trong link Figma.");
  }

  return {
    fileKey,
    nodeId: nodeIdParam.replace(/-/g, ":"),
  };
}

async function main() {
  const figmaUrl = process.argv[2];
  const token = process.env.FIGMA_TOKEN;

  if (!figmaUrl) {
    throw new Error("Can truyen link Figma. Vi du: node scripts/fetch-figma-frame.mjs <figma-url>");
  }

  if (!token) {
    throw new Error("Chua co bien moi truong FIGMA_TOKEN.");
  }

  const { fileKey, nodeId } = parseFigmaUrl(figmaUrl);
  const apiUrl = `https://api.figma.com/v1/files/${fileKey}/nodes?ids=${encodeURIComponent(nodeId)}`;
  const response = await fetch(apiUrl, {
    headers: {
      "X-Figma-Token": token,
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Figma API loi ${response.status}: ${body}`);
  }

  const data = await response.json();
  const node = data?.nodes?.[nodeId]?.document;

  if (!node) {
    throw new Error("Khong tim thay node trong ket qua API.");
  }

  console.log(JSON.stringify({
    fileKey,
    nodeId,
    name: node.name,
    type: node.type,
    absoluteBoundingBox: node.absoluteBoundingBox || null,
    childCount: Array.isArray(node.children) ? node.children.length : 0,
    children: Array.isArray(node.children)
      ? node.children.slice(0, 20).map((child) => ({
          id: child.id,
          name: child.name,
          type: child.type,
        }))
      : [],
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
