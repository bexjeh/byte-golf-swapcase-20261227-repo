import fs from "fs";
const { MAKEFUN_INPUT_DIR: i, MAKEFUN_OUTPUT_DIR: o } = process.env;
for (const f of fs.readdirSync(i))
  fs.writeFileSync(o + "/" + f.slice(0, -3) + ".out", fs.readFileSync(i + "/" + f, "utf8").replace(/[a-zA-Z]/g, c => c < "a" ? c.toLowerCase() : c.toUpperCase()).replace(/\n*$/, "\n"));
