/* Bliss Arcade — Supabase config for the AIM lobby chat.
 *
 * Filled in: project URL + anon (publishable) key are both wired in.
 * The only Supabase step left is running supabase-setup.sql from this
 * repo in the dashboard (SQL Editor → New query → paste → Run). It
 * creates the messages table, turns on Realtime, and sets the safety
 * rules. After that, the chat works — no deploy or rebuild needed
 * (GitHub Pages serves this file as-is).
 *
 * SAFETY: the anon key is meant to be public — it is safe to ship in
 * this file ONLY because supabase-setup.sql turns on Row Level Security
 * (RLS) with "anyone can read / anyone can insert" policies and NO
 * delete/update policy. Anonymous visitors can read and post messages
 * and nothing else. Darien deletes messages from the Supabase dashboard
 * (Table Editor → messages). Never put the `service_role` key here.
 */
window.BLISS_SUPABASE = {
  url: "https://qhaslyardgvydrcjxvyp.supabase.co",
  anonKey: "sb_publishable_IRDjOpBm2ewUNVTJSxtdhQ_vCAv8E37"
};
