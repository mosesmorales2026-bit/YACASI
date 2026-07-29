import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (request) => {
  const authorization =
    request.headers.get("Authorization");

  if (!authorization) {
    return new Response("Unauthorized", {
      status: 401,
    });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
  );

  const { requestId } = await request.json();

  const { data: deletion, error } = await supabase
    .from("account_deletion_requests")
    .select("*")
    .eq("id", requestId)
    .single();

  if (error || !deletion) {
    return new Response("Request not found", {
      status: 404,
    });
  }

  if (
    !["scheduled", "verification_pending"].includes(
      deletion.status
    )
  ) {
    return new Response(
      JSON.stringify({
        processed: false,
        reason: "Request is not ready.",
      }),
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  // Production implementation must:
  // 1. Verify the user's identity and deletion grace period.
  // 2. Cancel server-side entitlements when applicable.
  // 3. Remove or anonymize learner-owned records.
  // 4. Delete the Supabase Auth user last.
  // 5. Record an auditable completion receipt without retaining
  //    unnecessary personal information.

  return new Response(
    JSON.stringify({
      processed: false,
      reason:
        "Deletion executor is a production deployment contract.",
    }),
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
});
