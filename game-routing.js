(() => {
  function route() {
    const match = location.hash.match(/^#game-(0[1-8])$/);
    if (match) {
      openGame(GAMES.find(game => game.id === match[1]), false);
    } else {
      detail.classList.remove('show');
      window.collectionGame?.sync(null);
      window.spoonGame?.sync(null);
      window.mapGame?.sync(null);
      window.waitGame?.sync(null);
      window.companionGame?.sync(null);
      window.directiveGame?.sync(null);
      window.transferGame?.sync(null);
      window.changingGame?.sync(null);
      document.body.classList.remove('collection-mode');
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', route);
  if (/^#game-(0[1-8])$/.test(location.hash)) route();
})();
