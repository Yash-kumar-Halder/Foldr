const r = require("raylib");
const { init, loop } = require("./lib/setup");

function main() {
  const world = init();
  world.font = r.LoadFont("./assets/RobotoMono-VariableFont_wght.ttf");

  loop(world);
}

main();
