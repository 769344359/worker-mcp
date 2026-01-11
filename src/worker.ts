import { Hono } from "hono";
import { StreamableHTTPTransport } from "@hono/mcp";
import { server } from "./index.js";

const app = new Hono();

// Create the transport
const transport = new StreamableHTTPTransport();

app.get("/sse", async (c) => {
    // Connect the server to the transport if not already connected
    // Note: StreamableHTTPTransport handles multiple connections differently
    // but for the sake of simplicity with the current Server instance:
    await server.connect(transport);
    return transport.handleRequest(c);
});

app.post("/messages", async (c) => {
    return transport.handleRequest(c);
});

export default app;
