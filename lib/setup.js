const r = require("raylib");
const { directoryManager, workingDirectoryManager } = require("./config");

const Sidebar = require("../components/sidebar");
const NavigationBar = require("../components/navigationBar");
const Entry = require("../components/entry");
const BackButton = require("../components/backButton");
const ForwardButton = require("../components/forwardButton");

const { draw } = require("./render");

const initWindow = () => {
  const window = {
    width: 1700,
    height: 896,
    title: "Foldr",
    FPS: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.SetConfigFlags(r.FLAG_WINDOW_RESIZABLE);
  r.InitWindow(window.width, window.height, window.title);
  r.SetTargetFPS(window.FPS);

  return window;
};

const initUI = () => {
  const sidebar = Sidebar();
  const backButton = BackButton({ workingDirectoryManager });
  const forwardButton = ForwardButton({ workingDirectoryManager });

  const navigationBar = NavigationBar({
    workingDirectoryManager,
    backButton,
    forwardButton,
  });

  return {
    sidebar,
    backButton,
    forwardButton,
    navigationBar,
  };
};

const initDirectory = () => {
  const entries = directoryManager.getEntries();
  const children = getDirectoryComponent(entries);

  return {
    entries,
    children,
  };
};

const initLayout = () => {
  return {
    scissorArea: {
      x: 400,
      y: 50,
      width: 800,
      height: 800,
      offset: { y: 0 },
    },
  };
};

const init = () => {
  const window = initWindow();
  const ui = initUI();
  const directory = initDirectory();
  const layout = initLayout();

  return {
    window,
    ...ui,
    ...directory,
    ...layout,
  };
};

const getDirectoryComponent = (entries) => {
  const children = [];
  for (const child of entries) {
    children.push(new Entry(child));
  }

  return children;
};

const handleDirectoryClick = (world, point) => {
  for (const element of world.children) {
    if (!element.isDirectory()) continue;

    element.onClick(point, () => {
      workingDirectoryManager.goTo(element.getName());
      world.scissorArea.offset.y = 0;
    });
  }
};

const handleNavigationClick = (world, point) => {
  world.backButton.onClick(point);
  world.forwardButton.onClick(point);
  world.scissorArea.offset.y = 0;
  refreshDirectory(world);
};

const refreshDirectory = (world) => {
  const entries = directoryManager.getEntries();

  world.children = getDirectoryComponent(entries);
};

const handleMouseInput = (world) => {
  if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;

  const point = r.GetMousePosition();

  handleDirectoryClick(world, point);
  handleNavigationClick(world, point);

  refreshDirectory(world);
};

const handleScroll = (world) => {
  const wheel = r.GetMouseWheelMove();

  if (wheel === 0) return;

  const maxScroll = 0;
  const minScroll = -world.children.length * 60;
  const onScreen = world.children.slice(-12).length * 60;

  world.scissorArea.offset.y += wheel * 4;

  world.scissorArea.offset.y = Math.max(
    minScroll + onScreen,
    Math.min(maxScroll, world.scissorArea.offset.y),
  );
};

const update = (world) => {
  handleMouseInput(world);
  handleScroll(world);
};

const tearDown = () => {
  return r.WindowShouldClose();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

module.exports = {
  init,
  loop,
  tearDown,
  addDirectoryComponent: getDirectoryComponent,
};
