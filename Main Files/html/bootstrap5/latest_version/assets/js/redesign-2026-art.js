/* Contact tiles: photo strip per tile + live "Open now" status */
(function () {
  "use strict";
  var tiles = document.querySelectorAll(".ow26_contact .ow_info li");
  if (!tiles.length) return;

  var photos = [
    { src: "https://placehold.co/459x263", tag: "Call me" },
    { src: "https://placehold.co/460x268", tag: "Write to me" },
    { src: "https://placehold.co/459x268", tag: "Visit the studio" },
    { src: "https://placehold.co/460x263", tag: "Let's talk" }
  ];

  tiles.forEach(function (li, i) {
    var p = photos[i];
    if (!p) return;
    var fig = document.createElement("figure");
    fig.className = "ow26_photo";
    fig.innerHTML = '<img src="' + p.src + '" alt="" loading="lazy" /><figcaption class="ow26_glass">' + p.tag + "</figcaption>";
    li.appendChild(fig);
  });

  /* Live "Open now" chip for Mon-Fri 9-18, Sat 10-14 (visitor's local time) */
  var hoursTile = tiles[3];
  if (hoursTile && hoursTile.querySelector("div")) {
    var d = new Date(), day = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
    var open = (day >= 1 && day <= 5 && h >= 9 && h < 18) || (day === 6 && h >= 10 && h < 14);
    var chip = document.createElement("span");
    chip.className = "ow26_open" + (open ? " is_open" : "");
    chip.innerHTML = "<i></i>" + (open ? "Open now" : "Closed right now");
    hoursTile.querySelector("div").appendChild(chip);
  }
})();
