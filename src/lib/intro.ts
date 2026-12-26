/**
 * Runs before the page is drawn (see layout.tsx). The opening plays on the
 * home page, once per visit, and not for people who asked for less motion.
 */
export const introScript = `try{var h=${JSON.stringify(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`)};if(location.pathname===h&&!location.hash&&!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("intro","1");document.documentElement.dataset.intro="on"}}catch(e){}`;
