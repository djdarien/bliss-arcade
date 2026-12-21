/* Bliss Arcade — Bliss Mix (Winamp playlist manifest)
 *
 * The playlist Webamp opens with. Every track is a lossless FLAC in
 * assets/music/ — no transcoding anywhere: Chromium decodes the FLAC
 * natively, so what you hear is the file itself.
 *
 * TO ADD YOUR OWN SONGS: drop the .flac file (or .mp3/.ogg)
 * into assets/music/ and add one line to `tracks` below, then rebuild
 * with `npm run dist:win`. The playlist is called "Bliss Mix".
 *
 * The three tracks below are the seeds: public-domain Musopen
 * recordings from Wikimedia Commons — Haydn String Quartet Op. 64
 * No. 5 "The Lark" I, Grieg Peer Gynt Suite No. 1 IV, Borodin String
 * Quartet No. 1 III. Total: ~97 MB.
 *
 * NOTE: assigned to window so the app can read it from any script
 * (a top-level `const` does not become a window property).
 */
window.BLISS_MIX = {
  name: "Bliss Mix",
  tracks: [
    {
      title: "String Quartet Op. 64 No. 5 'The Lark' — I. Allegro moderato",
      artist: "Joseph Haydn · Musopen String Quartet",
      file: "assets/music/haydn-lark-1.flac"
    },
    {
      title: "Peer Gynt Suite No. 1 — IV. In the Hall of the Mountain King",
      artist: "Edvard Grieg · Musopen Symphony",
      file: "assets/music/grieg-mountain-king.flac"
    },
    {
      title: "String Quartet No. 1 — III. Scherzo. Prestissimo",
      artist: "Alexander Borodin · Musopen String Quartet",
      file: "assets/music/borodin-scherzo.flac"
    }
  ]
};
