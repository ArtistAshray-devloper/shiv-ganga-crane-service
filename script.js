
const cranes = [
  {name: "Hydra 14 Ton",image: "images/cranes/Hydra 14ton.jpg"},
  { name: "Frana-17ton", image: "images/cranes/Frana-17ton.jpg" },
  { name: "XCMG-150ton", image: "images/cranes/XCMG-150ton.jpg" },
  { name: "XCMG-80 ton", image: "images/cranes/XCMG-80 ton.jpg" },
  { name: "Zoomlion-25ton", image: "images/cranes/Zoomlion-25ton.webp" },

];

const gallery = document.getElementById("crane-list");

gallery.innerHTML = cranes.map(crane => `
  <div class="crane-card">
    <img src="${crane.image}" alt="${crane.name}">
    <div class="crane-info">
      <h3>${crane.name}</h3>
    </div>
  </div>
`).join("");
