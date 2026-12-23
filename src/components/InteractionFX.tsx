/*import {useEffect} from 'react';

export default function InteractionFX(){
  useEffect(()=>{
    const fine = window.matchMedia('(pointer:fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce) return;
    const cursor = document.createElement('div');
    const dot = document.createElement('div');
    cursor.className='cursor-glow'; dot.className='cursor-dot';
    if(fine){document.body.append(cursor,dot);}
    let raf=0;
    const move=(e:MouseEvent)=>{
      document.documentElement.style.setProperty('--pointer-x',`${e.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y',`${e.clientY}px`);
      if(!fine)return;
      cancelAnimationFrame(raf);
      raf=requestAnimationFrame(()=>{
        cursor.style.transform=`translate3d(${e.clientX-18}px,${e.clientY-18}px,0)`;
        dot.style.transform=`translate3d(${e.clientX-3}px,${e.clientY-3}px,0)`;
      });
    };
    const over=(e:MouseEvent)=>{if((e.target as HTMLElement).closest('a,button,input,select,textarea,[role="button"]')) document.body.classList.add('pointer-hover'); else document.body.classList.remove('pointer-hover');};
    window.addEventListener('mousemove',move,{passive:true});
    document.addEventListener('mouseover',over);
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
    }),{threshold:.12});
    document.querySelectorAll('.reveal-on-scroll').forEach(el=>observer.observe(el));
    return ()=>{window.removeEventListener('mousemove',move);document.removeEventListener('mouseover',over);cancelAnimationFrame(raf);observer.disconnect();cursor.remove();dot.remove();document.body.classList.remove('pointer-hover');};
  },[]);
  return null;
}
*/
import { useEffect } from 'react';

export default function InteractionFX() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-on-scroll').forEach((element) => {
        element.classList.add('is-visible');
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px 80px 0px',
      },
    );

    const observeElements = (node: Node) => {
      if (!(node instanceof Element)) return;

      if (node.matches('.reveal-on-scroll')) {
        revealObserver.observe(node);
      }

      node.querySelectorAll('.reveal-on-scroll').forEach((element) => {
        revealObserver.observe(element);
      });
    };

    observeElements(document.body);

    // Observe elements dynamically added by React Router.
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach(observeElements);
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    let cursor: HTMLDivElement | null = null;
    let dot: HTMLDivElement | null = null;
    let animationFrame = 0;

    if (finePointer) {
      cursor = document.createElement('div');
      dot = document.createElement('div');

      cursor.className = 'cursor-glow';
      dot.className = 'cursor-dot';

      document.body.append(cursor, dot);

      const handleMouseMove = (event: MouseEvent) => {
        cancelAnimationFrame(animationFrame);

        animationFrame = requestAnimationFrame(() => {
          if (!cursor || !dot) return;

          cursor.style.transform =
            `translate3d(${event.clientX - 18}px, ${event.clientY - 18}px, 0)`;

          dot.style.transform =
            `translate3d(${event.clientX - 3}px, ${event.clientY - 3}px, 0)`;
        });
      };

      const handleMouseOver = (event: MouseEvent) => {
        const target = event.target;

        const interactive =
          target instanceof Element &&
          Boolean(
            target.closest(
              'a, button, input, select, textarea, [role="button"]',
            ),
          );

        document.body.classList.toggle('pointer-hover', interactive);
      };

      window.addEventListener('mousemove', handleMouseMove, {
        passive: true,
      });

      document.addEventListener('mouseover', handleMouseOver);

      document.documentElement.classList.add('motion-ready');

      return () => {
        mutationObserver.disconnect();
        revealObserver.disconnect();

        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseover', handleMouseOver);

        cancelAnimationFrame(animationFrame);

        cursor?.remove();
        dot?.remove();

        document.body.classList.remove('pointer-hover');
        document.documentElement.classList.remove('motion-ready');
      };
    }

    document.documentElement.classList.add('motion-ready');

    return () => {
      mutationObserver.disconnect();
      revealObserver.disconnect();

      document.documentElement.classList.remove('motion-ready');
    };
  }, []);

  return null;
}