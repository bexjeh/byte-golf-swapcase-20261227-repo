const fs = require("fs");
const file = fs.readdirSync("/input")[0];
const input = fs.readFileSync("/input/" + file);
fs.writeFileSync("/output/" + file.replace(".in", ".out"), input.map((c) => (c | 32) >= 97 && (c | 32) <= 122 ? c ^ 32 : c));
