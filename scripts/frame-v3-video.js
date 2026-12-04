/**
 * SOLUZ / FRAME Edition · Sprint 4 · film-loop controller.
 * Optional visual enhancement only. Never interacts with calculators,
 * the PDF, article content, hash routing or menu selections.
 */
(() => {
  'use strict';
  const overlay=document.getElementById('introOverlay');
  const video=document.getElementById('frameSolarLoop');
  if(!overlay || !video || !window.matchMedia) return;

  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact=window.matchMedia('(max-width: 790px)');
  const conn=navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData=!!(conn && conn.saveData);
  const file='assets/soluz-solar-loop.mp4';
  const canPlay=()=> !reduced.matches
    && !compact.matches
    && !saveData
    && !document.hidden
    && !overlay.classList.contains('hidden');

  function syncVideo(){
    if(!canPlay()){
      if(!video.paused) video.pause();
      return;
    }
    // Assign the MP4 only when playback is appropriate. On mobile,
    // data-saving mode and direct module links it is never downloaded.
    if(!video.hasAttribute('src')){
      video.src=file;
      video.load();
    }
    video.muted=true;
    const playback=video.play();
    if(playback && typeof playback.catch==='function'){
      playback.catch(()=>{/* Poster image remains visible if playback is blocked. */});
    }
  }
  const observer=new MutationObserver(syncVideo);
  observer.observe(overlay,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',syncVideo);
  [reduced,compact].forEach(media=>{
    if(media.addEventListener)media.addEventListener('change',syncVideo);
    else if(media.addListener)media.addListener(syncVideo);
  });
  video.addEventListener('error',()=>video.pause());
  syncVideo();
})();