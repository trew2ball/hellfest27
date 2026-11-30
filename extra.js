/* Compléments trouvés par Claude, utilisés quand la case du tableur est vide.
   photoFix remplace la photo du tableur (homonyme corrigé). */
const SC_A = id => 'https://i.scdn.co/image/ab67616100005174' + id; // photo d'artiste
const SC_C = id => 'https://i.scdn.co/image/ab67616d00001e02' + id; // pochette
window.EXTRA = {
  "billy-talent": { ig: "https://www.instagram.com/billytalentband/" },
  "sinister-90": { photo: SC_A("443c80d399d72b5f95243266") },
  "condkoi": { photo: SC_C("ba39f150cee9d3fc8ec37985") },
  "ravn": { photo: SC_C("ffaec901658a130d9ff04156") },
  "mur": { photo: SC_A("d778a5ff7c499c29d3093625") },
  "cobra": { photo: SC_C("51c629d4a16aa0882298f536") },
  "earth": { photo: SC_A("a32c6d1f937869bf007964c3") },
  "queen-ares": { photo: SC_C("03a301c7dd47d627740768c4") },
  "la-ruda": { photo: SC_C("066bff3f80f03a3232e9a9c8") },
  "jack-the-bearded-fishermen": { photo: SC_A("a37b53f5cd1ac615dfacdf36") },
  "sarab": { photo: SC_C("26fbb44f6d7632edfcb875a7") },
  "seth": { photo: SC_A("6d79861c28d1ff8b445d3c4e") },
  "supersobre": { photo: "https://i.ytimg.com/vi/ex58_9pYJrg/hqdefault.jpg" },
  "void": { photoFix: SC_C("b1a5e34c1d7db21cd132d465") },
  "witches": { photoFix: SC_C("3c8bd89d61fedd70310e489a") }
};
