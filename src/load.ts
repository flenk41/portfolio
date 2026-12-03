import { readFileSync } from "node:fs";
import { isAsset, parseAsset, type Asset } from "./asset.js"
import { Portfolio } from "./portfolio.js";
import { getPrice } from "./price.js";

const json = readFileSync("my-portfolio.json", "utf-8");

const assets = parseAsset(json);
const portfolio = new Portfolio();

for (const asset of assets) {
    portfolio.add(asset);
}

const lines = portfolio.returnerlines();
for (const line of lines) {
    console.log(line);
}

console.log(`Итого из портфеля: ${portfolio.total()}`);

console.log(await getPrice("MOEX"));