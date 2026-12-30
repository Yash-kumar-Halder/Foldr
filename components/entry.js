const r = require("raylib");

const Entry = function (dir) {
  const directory = dir;

  const rec = {
    x: 0,
    y: 0,
    width: 1200,
    height: 40,
  };

  const color = {
    r: 255,
    g: 255,
    b: 255,
    a: 20,
  };

  return {
    draw(x, y, font) {
      rec.x = x;
      rec.y = y;
      r.DrawRectangleRounded(rec, 0.25, 20, color);
      r.DrawTextEx(
        font,
        directory.name,
        { x: x + 20, y: y + 7 },
        22,
        2,
        r.WHITE,
      );
    },

    onClick(point, callBack) {
      const isClicked =
        point.x >= rec.x &&
        point.x <= rec.x + rec.width &&
        point.y >= rec.y &&
        point.y <= rec.y + rec.height;
      isClicked && callBack();
    },

    getName() {
      return directory.name;
    },

    isDirectory() {
      return directory.isDirectory();
    },
  };
};

module.exports = Entry;
