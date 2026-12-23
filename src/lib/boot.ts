/* Runs before the first paint: device classes the styles need, and a paper cover until the loader starts.
   The cover lifts by itself after four seconds, so a failed script can never hide the page. */
export const device = `var r=document.documentElement;try{var u=navigator.userAgent;if(/^((?!chrome|chromium|crios|android|edg).)*safari/i.test(u)||/iP(hone|ad|od)/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1))r.classList.add('sf');if(matchMedia('(hover: none) and (pointer: coarse)').matches)r.classList.add('lite');}catch(e){}`;
export const boot = `${device}r.classList.add('boot');setTimeout(function(){r.classList.remove('boot')},4000);`;
