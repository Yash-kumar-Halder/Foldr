const r = require("raylib");

const ForwardButton = ({ workingDirectoryManager }) => {
  const centerX = 320 + 5 + 30;
  const centerY = 10 + 15;
  const rad = 12;
  const color = { r: 50, g: 50, b: 50, a: 255 };

  const rec = {
    x: centerX - rad / 2,
    y: centerY - rad / 2,
    width: rad,
    height: rad,
  };

  return {
    draw(font) {
      r.DrawCircle(centerX, centerY, rad, color);
      r.DrawTextEx(
        font,
        `>`,
        { x: centerX - 6, y: centerY - 12 },
        24,
        2,
        r.WHITE,
      );
    },

    onClick(point) {
      const isClicked =
        point.x >= rec.x &&
        point.x <= rec.x + rec.width &&
        point.y >= rec.y &&
        point.y <= rec.y + rec.height;
      isClicked && workingDirectoryManager.goForward();
    },
  };
};

module.exports = ForwardButton;
