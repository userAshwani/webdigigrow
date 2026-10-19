// Hides #preloader once the page is loaded, independent of jQuery/script.js.
// script.js normally fades the preloader out itself, but that only happens if
// every script ahead of it in the load queue runs without error. On slower
// or different networks that ordering can race and throw, which leaves the
// preloader stuck on screen forever. This failsafe hides it on window `load`
// and, if that never fires, forces it closed after 4 seconds regardless.
const FAILSAFE_SCRIPT = `
(function () {
  function hidePreloader() {
    var el = document.getElementById('preloader');
    if (!el || el.dataset.hidden === '1') return;
    el.dataset.hidden = '1';
    el.style.transition = 'opacity .4s ease';
    el.style.opacity = '0';
    el.style.pointerEvents = 'none';
    setTimeout(function () { el.style.display = 'none'; }, 400);
  }
  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    window.addEventListener('load', hidePreloader);
  }
  setTimeout(hidePreloader, 4000);
})();
`;

export default function Preloader() {
  return (
    <>
        {/*Start Preloader*/}
        <div id="preloader">
          <div className="preloader">
            <span />
            <span />
          </div>
        </div>
        {/*End Preloader*/}
        <script dangerouslySetInnerHTML={{ __html: FAILSAFE_SCRIPT }} />
    </>
  );
}
