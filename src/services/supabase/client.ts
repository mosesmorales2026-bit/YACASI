import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { env } from "../../config/env";

// Static web export (`web.output: "static"`) prerenders every route in a
// plain Node.js process with no `window`/DOM. On the web platform,
// AsyncStorage resolves to a localStorage-backed shim that touches
// `window` synchronously, which crashes that process. A real browser
// always has `window` defined, so this only swaps in the in-memory
// stand-in during prerendering — real users never see it, and native
// builds never resolve to this code path at all (AsyncStorage resolves to
// a native module there, unaffected by this check).
const hasWindow = typeof window !== "undefined";

const prerenderOnlyStorage = {
  getItem: async () => null,
  setItem: async () => {},
  removeItem: async () => {},
};

export const supabase = createClient(env.supabaseUrl, env.supabaseAnonKey, {
  auth: {
    storage: hasWindow ? AsyncStorage : prerenderOnlyStorage,
    autoRefreshToken: hasWindow,
    persistSession: hasWindow,
    detectSessionInUrl: false,
  },
});
