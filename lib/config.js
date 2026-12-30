const DirectoryManager = require("./directoryManager");
const WorkingDirectoryManager = require("./workingDirectorymanager");

const workingDirectoryManager = WorkingDirectoryManager("/");
const directoryManager = DirectoryManager(workingDirectoryManager);

module.exports = { directoryManager, workingDirectoryManager };
