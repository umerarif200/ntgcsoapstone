import { useEffect } from "react";

export default function useScrollReveal(selector = ".reveal", rootMargin = "0px 0px -10% 0px"){
  useEffect(()=>{
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if(!els.length) return;
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, { root: null, rootMargin, threshold: 0.1 });
    els.forEach(el=>obs.observe(el));
    return ()=>obs.disconnect();
  },[selector, rootMargin]);
}
