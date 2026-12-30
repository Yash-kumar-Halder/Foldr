const r = require("raylib");

const drawEntries = (entries, offset, font) => {
  for (let i = 0; i < entries.length; i++) {
    const y = offset.y + 100 + i * 40 + i * 20;
    entries[i].draw(400, y, font);
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  const { sidebar, navigationBar } = world;
  const { x, y, width, height, offset } = world.scissorArea;

  r.BeginScissorMode(x, y, width, height);
  drawEntries(world?.children, offset, world.font);
  r.EndScissorMode();

  sidebar.draw();
  navigationBar.draw(world);

  r.EndDrawing();
};

module.exports = { draw };
