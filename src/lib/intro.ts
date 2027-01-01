/** Session key: when the home page opening last played (ms). */
export const INTRO_SEEN = 'helios-intro';
/** The opening plays again this long after it last ended. */
export const INTRO_EVERY = 5 * 60 * 1000;

/**
 * Runs before first paint and holds the hero text back (data-intro="wait") until Hero.tsx is
 * ready, so text and dots start together. If that takes over 2.5 s, the finished hero shows
 * and the opening is skipped.
 */
export const INTRO_SCRIPT = `try{var r=document.documentElement,s=sessionStorage;if(location.pathname==='/'&&!location.hash&&Date.now()-s.getItem('${INTRO_SEEN}')>=${INTRO_EVERY}&&!matchMedia('(prefers-reduced-motion: reduce)').matches){r.setAttribute('data-intro','wait');setTimeout(function(){if(r.getAttribute('data-intro')==='wait'){r.removeAttribute('data-intro');s.setItem('${INTRO_SEEN}',Date.now())}},2500)}}catch(e){}`;
