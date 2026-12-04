// Boutons de partage : de simples liens vers les réseaux, construits ici.
// Aucun script, aucun « widget » ni aucune image des réseaux n'est chargé sur le musée :
// tant que le visiteur ne clique pas, aucun réseau social ne sait qu'il est là.
(() => {
  const bloc = document.querySelector("[data-partage]");
  if (!bloc) return;
  const url = location.origin + location.pathname;               // sans paramètres ni ancre
  const texte = bloc.dataset.texte || document.title;
  const u = encodeURIComponent(url), t = encodeURIComponent(texte);
  const liens = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    x:        `https://x.com/intent/post?text=${t}&url=${u}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    bluesky:  `https://bsky.app/intent/compose?text=${t}%20${u}`,
  };
  bloc.querySelectorAll("[data-reseau]").forEach((a) => { a.href = liens[a.dataset.reseau]; });

  const copier = bloc.querySelector("[data-copier]");
  const etat = bloc.querySelector("[data-partage-etat]");
  if (copier && navigator.clipboard) {
    copier.hidden = false;
    copier.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(url); etat.textContent = "Lien copié."; }
      catch { etat.textContent = "Copie impossible : copiez l'adresse dans la barre du navigateur."; }
    });
  }
})();
