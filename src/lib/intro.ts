/** Session key: the home page opening plays once per browser session. */
export const INTRO_SEEN = 'helios-intro';

/**
 * Runs before first paint and holds the hero text back (data-intro="wait") until Hero.tsx is
 * ready, so text and dots start together. If that takes over 2.5 s, the finished hero shows
 * and the opening is skipped.
 */
export const INTRO_SCRIPT = `try{var r=document.documentElement,s=sessionStorage;if(location.pathname==='/'&&!location.hash&&!s.getItem('${INTRO_SEEN}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){r.setAttribute('data-intro','wait');setTimeout(function(){if(r.getAttribute('data-intro')==='wait'){r.removeAttribute('data-intro');s.setItem('${INTRO_SEEN}','1')}},2500)}}catch(e){}`;
