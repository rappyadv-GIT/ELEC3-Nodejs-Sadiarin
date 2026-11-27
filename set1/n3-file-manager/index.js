// Name: [RALPH DAINUEL SADIARIN] | Section: [IV-BSIT-B]
// Activity: N3 - File Manager with fs and path | Date: [11/27//26]

const fs = require("fs");
const path = require("path");
const filesDirectory = path.join(__dirname, "files");
fs.mkdirSync(filesDirectory, { recursive: true });

function targetPath(filename) {
  // Keep user-supplied file names inside the files directory.
  if (!filename || path.basename(filename) !== filename) {
    throw new Error("Use a file name only; directory paths are not allowed.");
  }
  return path.join(filesDirectory, filename);
}

function run() {
  const [command, filename, ...contentParts] = process.argv.slice(2);
  try {
    if (command === "create") {
      if (!contentParts.length) throw new Error('Usage: create <filename> "content"');
      fs.writeFileSync(targetPath(filename), contentParts.join(" "), "utf8");
      console.log("Created:", filename);
    } else if (command === "read") {
      console.log(fs.readFileSync(targetPath(filename), "utf8"));
    } else if (command === "update") {
      if (!contentParts.length) throw new Error('Usage: update <filename> "text to append"');
      fs.appendFileSync(targetPath(filename), contentParts.join(" "), "utf8");
      console.log("Updated:", filename);
    } else if (command === "delete") {
      fs.unlinkSync(targetPath(filename));
      console.log("Deleted:", filename);
    } else if (command === "list") {
      const names = fs.readdirSync(filesDirectory);
      if (!names.length) console.log("No files found.");
      names.forEach((name) => {
        const fullPath = path.join(filesDirectory, name);
        if (fs.statSync(fullPath).isFile()) {
          console.log(`Path: ${fullPath}`);
          console.log(`Name: ${path.basename(fullPath)}`);
          console.log(`Extension: ${path.extname(fullPath)}`);
          console.log(`Contents: ${fs.readFileSync(fullPath, "utf8")}\n`);
        }
      });
    } else {
      console.log("Commands: create <file> <content> | read <file> | update <file> <text> | delete <file> | list");
    }
  } catch (error) {
    if (error.code === "ENOENT") console.error("File does not exist:", filename);
    else console.error("Error:", error.message);
    process.exitCode = 1;
  }
}
run();
