const path = require("node:path");

const WorkingDirectoryManager = function (initial) {
  const history = [initial];
  let currentPWD = 0;

  return {
    getCurrentPWD() {
      return history[currentPWD];
    },
    goTo(visitDirectory) {
      const newPath = path.join(history[currentPWD], visitDirectory);
      history.push(newPath);
      currentPWD = history.length - 1;
    },
    goBack() {
      if (history.length === 0) return;
      currentPWD--;
    },
    goForward() {
      if (currentPWD === history.length - 1) return;
      currentPWD++;
    },
  };
};

module.exports = WorkingDirectoryManager;
