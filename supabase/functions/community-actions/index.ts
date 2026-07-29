import { serve } from "https://deno.land/std/http/server.ts";

serve(async (request) => {
  if (request.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405,
    });
  }

  const authorization =
    request.headers.get("authorization");

  if (!authorization) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  return Response.json(
    {
      error:
        "Community actions require deployed authentication, rate limits, alias validation, membership checks, moderation logging, and abuse review.",
      implemented: false,
    },
    { status: 501 }
  );
});
