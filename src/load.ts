import { readFileSync } from "node:fs";
import { isAsset, parseAsset, type Asset } from "./asset.js"
import { Portfolio } from "./portfolio.js";
import { getPrice } from "./price.js";

const json = readFileSync("my-portfolio.json", "utf-8");

const assets = parseAsset(json);
const portfolio = new Portfolio();

type Prices = Map<string, number>;

const prices: Prices = new Map();
for (const asset of assets) {
    portfolio.add(asset);
    prices.set(asset.ticker, await getPrice(asset.ticker));
}

const lines = portfolio.returnerlines();
for (const line of lines) {
    console.log(line);
}

console.log(`Итого из портфеля: ${portfolio.total().toFixed(2)}`);