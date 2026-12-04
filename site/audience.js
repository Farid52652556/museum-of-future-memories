// Mesure d'audience : Umami Cloud, sans cookie et sans identifiant stocké dans le navigateur.
// Données envoyées : page vue, site d'origine (référent), navigateur, système, type d'appareil,
// taille d'écran, langue, pays déduit de l'IP (l'IP elle-même n'est pas conservée par Umami).
// Paramètres d'URL (?...) et ancres (#...) exclus. Rien n'est chargé si le visiteur s'est opposé
// (page Confidentialité), ni si le site est ouvert en local.
(() => {
  const UMAMI = {
    script: "https://cloud.umami.is/script.js",       // donnée par le tableau de bord Umami
    siteId: "d30f23cd-536e-4d02-9bc5-50bc0e82374b",     // Umami > Settings > Websites > Tracking code
  };
  let oppose = false;
  try { oppose = localStorage.getItem("umami.disabled") === "1"; } catch { /* stockage indisponible */ }
  const local = ["localhost", "127.0.0.1", ""].includes(location.hostname) || location.protocol === "file:";
  if (oppose || local || UMAMI.siteId.startsWith("A_REMPLACER")) return;

  const s = document.createElement("script");
  s.defer = true;
  s.src = UMAMI.script;
  s.dataset.websiteId = UMAMI.siteId;
  s.dataset.excludeSearch = "true";
  s.dataset.excludeHash = "true";
  document.head.append(s);
})();
