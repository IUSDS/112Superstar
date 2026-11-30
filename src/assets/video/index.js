// Video registry. Files are emitted with hashed names under /assets/, so they
// get the long-lived cache headers from vercel.json and change URL whenever
// the file changes.
//
// Home hero film: 18 s muted loop cut from "KY Superstar global broker video"
// (opening exterior sequence, end-card text removed). H.264, no audio,
// fast start. Encode settings are in the README.
import heroLoopDesktop from "./superstar-hero-loop-1080.mp4"; // 1920×1080, ~6.2 MB
import heroLoopMobile from "./superstar-hero-loop-720.mp4"; // 1280×720, ~2.9 MB

export const heroFilm = { desktop: heroLoopDesktop, mobile: heroLoopMobile };
