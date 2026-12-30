const fs = require("node:fs");

const DirectoryManager = (workingDirectoryManager) => {
  return {
    getEntries() {
      const pwd = workingDirectoryManager.getCurrentPWD();
      const entries = fs.readdirSync(pwd, { withFileTypes: true });
      const filteredEntries = entries.filter(
        (entries) => entries.name[0] !== ".",
      );
      return filteredEntries;
    },
  };
};

module.exports = DirectoryManager;
