const r = require("raylib");

const NavigationBar = ({
  workingDirectoryManager,
  backButton,
  forwardButton,
}) => {
  const windowWidth = r.GetScreenWidth();
  const rec = {
    x: 300,
    y: 0,
    width: windowWidth - 300,
    height: 50,
  };
  const color = { r: 20, g: 20, b: 20, a: 255 };

  return {
    draw(world) {
      r.DrawRectangleRec(rec, color);
      r.DrawTextEx(
        world.font,
        `$: ${workingDirectoryManager.getCurrentPWD()}`,
        { x: rec.x + 90, y: rec.y + 10 },
        26,
        2,
        r.WHITE,
      );
      backButton.draw(world.font);
      forwardButton.draw(world.font);
    },
  };
};

module.exports = NavigationBar;
