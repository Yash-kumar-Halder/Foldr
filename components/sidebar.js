const r = require("raylib");

const Sidebar = () => {
  const rec = {
    x: 0,
    y: 0,
    width: 300,
    height: 896,
  };
  const color = { r: 12, g: 14, b: 16, a: 255 };

  return {
    draw() {
      r.DrawRectangleRec(rec, color);
    },
  };
};

module.exports = Sidebar;
