import { Mark } from "@/components/ui";
import Spinner from "./Spinner";

/*
 * Full-screen loading, controlled by data-boot on <html> (styles in globals.css):
 *   splash  first page of a browser session: brand animation, shown for at least SPLASH_MS
 *   load    later full page loads: preloader, only appears if loading takes over 300ms
 *   done    splash fading out
 * It runs before React and never appears without JavaScript, so it can't trap a visitor.
 */
const SPLASH_MS = 1200;
const GIVE_UP_MS = 5000;

const script = `(function(){
var d=document,h=d.documentElement,first=true,over=false,t0=Date.now();
try{first=!sessionStorage.getItem("booted");sessionStorage.setItem("booted","1")}catch(e){first=false}
if(matchMedia("(prefers-reduced-motion: reduce)").matches)first=false;
h.dataset.boot=first?"splash":"load";
function p(n){h.style.setProperty("--boot",n)}
function end(){if(over)return;over=true;p(1);if(first)h.dataset.boot="done";else delete h.dataset.boot;
removeEventListener("pointerdown",end);removeEventListener("keydown",end);
setTimeout(function(){delete h.dataset.boot;h.style.removeProperty("--boot")},450)}
p(.15);
d.addEventListener("DOMContentLoaded",function(){p(.55)});
addEventListener("load",function(){p(.8);d.fonts.ready.then(function(){p(1);
setTimeout(end,first?Math.max(300,${SPLASH_MS}-(Date.now()-t0)):0)})});
addEventListener("pointerdown",end);addEventListener("keydown",end);
setTimeout(end,${GIVE_UP_MS});
})()`;

export const BootScript = () => <script dangerouslySetInnerHTML={{ __html: script }} />;

export default function BootScreen() {
  return (
    <div className="boot" aria-hidden="true">
      <div className="boot-splash">
        <Mark className="h-12 w-16" />
        <p className="mb-6 mt-4 text-2xl font-bold tracking-tight">DS Techpro</p>
        <div className="boot-bar" />
      </div>
      <div className="boot-load">
        <Spinner className="size-8" />
        <p className="mt-4 text-[15px] font-semibold">Loading</p>
      </div>
    </div>
  );
}
