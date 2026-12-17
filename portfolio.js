const $ = (s) => document.querySelector(s),
  dlg = $("dialog"),
  box = $("#demo"),
  data = plantData;
const path = (d, c, w = 1) =>
  '<path d="' +
  d +
  '" stroke="' +
  c +
  '" stroke-width="' +
  w +
  '" fill="none"/>';
for (let i = 0; i < 5; i++)
  $("#mark").innerHTML += path(
    "M" +
      (3 + i * 2) +
      " 35 Q" +
      (2 + i * 2) +
      " " +
      (6 + i * 4) +
      " 35 " +
      (3 + i * 3) +
      " Q32 " +
      (32 - i * 3) +
      " " +
      (3 + i * 2) +
      " 35",
    "#235841",
    1.35,
  );
for (let i = 0; i < 24; i++) {
  let d = "";
  for (let j = 0; j <= 280; j++) {
    let a = (j * Math.PI) / 140,
      r =
        1 +
        0.12 * Math.sin(3 * a + 0.7) +
        0.05 * Math.sin(5 * a - 1) +
        0.04 * Math.sin(a * 6 + i * 0.05);
    let x = 310 + (95 + 7.55 * i) * Math.cos(a) * r - 55 * Math.sin(a),
      y = 250 + (115 + 4.3 * i) * Math.sin(a) * r;
    d += (j ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
  }
  $("#contour").innerHTML += path(d, "#b5c6b7", 0.76);
}
function surface(alpha) {
  let out = "";
  for (let axis of [0, 1])
    for (let i = 0; i <= 24; i++) {
      let d = "";
      for (let j = 0; j <= 48; j++) {
        let k = (axis ? i * 2 : j) / 48,
          l = (axis ? j : i * 2) / 48;
        let x = 200 + (k - l) * 175,
          y = 128 + 48 * (k + l) - 202 * k ** alpha * l ** (1 - alpha);
        d += (j ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }
      out += path(d, axis ? "#92c1a6" : "#e6e8bd", 0.94);
    }
  return out;
}
$("#graph").innerHTML = surface(0.48);
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("nav").onclick = () => {
  $("nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
};
function openDemo(tag, title, content) {
  $("#tag").textContent = tag;
  $("#title").textContent = title;
  box.innerHTML = content;
  dlg.showModal();
  dlg.scrollTop = 0;
}
$("#plant").onclick = () => {
  openDemo(
    "01 / Model inspection",
    "Plant Life Support",
    '<div class="experiment"><img id="crop" alt="Plant crop"><div><small id="stamp"></small><p>Can a photo estimate visible stress? Compare my scores with a ridge regression trained on frozen ResNet18 features.</p><table></table><label id="counter" for="slide"></label><input id="slide" type="range" min="0" max="17" value="0"><small id="sensor"></small></div></div><p>Wilting runs from 0–2. Color change and damage run from 0–3. Higher scores mean more visible stress. Sensor values are trailing 30-minute averages.</p><a class="textlink" href="https://github.com/Madelyne-Goforth/plant-life-support">Read the full experiment ↗</a>',
  );
  let slide = $("#slide");
  slide.max = data.length - 1;
  slide.oninput = () => {
    let [stamp, photo, scores, env] = data[slide.value];
    $("#crop").src = photo;
    $("#stamp").textContent = stamp;
    $("#sensor").textContent = env;
    $("#counter").textContent =
      "Validation image " + (+slide.value + 1) + " of " + data.length;
    $("table").innerHTML =
      "<tr><th>Symptom</th><th>Human</th><th>Model</th></tr>" +
      ["Wilting", "Color change", "Damage"]
        .map(
          (n, i) =>
            "<tr><td>" +
            n +
            "</td><td>" +
            scores[i] +
            "</td><td>" +
            Number(scores[i + 3]).toFixed(2) +
            "</td></tr>",
        )
        .join("");
  };
  slide.oninput();
};
$("#economy").onclick = () => {
  openDemo(
    "02 / Interactive illustration",
    "Production playground",
    '<svg style="background:#153e34;max-height:290px" viewBox="0 0 400 244"></svg><label>Capital elasticity α &nbsp; <b></b><input type="range" min="1" max="9" value="5" aria-label="Capital elasticity"></label><p>In this Cobb–Douglas model, output Y = K<sup>α</sup> L<sup>1−α</sup>. Move the slider to see how the surface bends as production becomes more sensitive to capital (K) or labor (L).</p><p id="amount"></p>',
  );
  let slider = $("#demo input");
  slider.oninput = () => {
    let a = slider.value / 10;
    $("#demo b").textContent = a;
    $("#demo svg").innerHTML = surface(a);
    $("#amount").textContent =
      "With 100 units of capital and 25 of labor, output is " +
      (100 ** a * 25 ** (1 - a)).toFixed(1) +
      " units.";
  };
  slider.oninput();
};
$("#game").onclick = () =>
  openDemo(
    "03 / UCLA CS 174A",
    "Boelter Backrooms",
    '<img style="width:100%" alt="Boelter Hall elevator" src="' +
      $("#game img").src +
      '"><p>You’re on the fifth floor of Boelter Hall. Can you get out? I worked with two teammates on this Three.js escape game, building Floor 2 puzzles, stairwell progression, and deployment.</p><p>Play on desktop. Click to look around, use WASD to move and F to interact.</p><a class="primary" href="https://madelyne-goforth.github.io/boelter_backrooms/">Play the game ↗</a> &nbsp; <a class="textlink" href="https://github.com/Madelyne-Goforth/boelter_backrooms">Source code ↗</a>',
  );
