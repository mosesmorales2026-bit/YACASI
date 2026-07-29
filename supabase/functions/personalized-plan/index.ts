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
        "Personalized plan generation requires deployed authentication, learner-owned data access, AI provider credentials, usage limits, and persistence.",
      implemented: false,
    },
    { status: 501 }
  );
});
