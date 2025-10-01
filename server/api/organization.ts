import { ApiHandlerFactory } from "./handlers/handler-factory";

export default defineEventHandler(async (event) => {
  // Set headers for caching
  setHeader(event, "Content-Type", "application/json");
  setHeader(event, "Cache-Control", "public, max-age=300"); // Cache for 5 minutes

  try {
    // Get runtime config for environment variables
    const config = useRuntimeConfig();

    // Get organization linkName from runtime config or fallback
    const linkName = config.organizationLinkName || "khelanpatel";

    const handler = ApiHandlerFactory.getHandler("organization", {
      linkName,
    });
    const data = await handler.fetchData();
    return data;
  } catch (error: unknown) {
    console.error("Error fetching organization data:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to fetch organization data",
    });
  }
});
