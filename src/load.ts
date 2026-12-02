import { readFileSync } from "node:fs";
import { isAsset, type Asset } from "./asset.js"
import { Portfolio } from "./portfolio.js";

const json = readFileSync("portfolio.json", "utf-8");

const data: unknown = JSON.parse(json);
if (!Array.isArray(data)) throw new Error("Ожидался массив активов");

const portfolio = new Portfolio();


for (let i = 0; i < data.length; i++) {
    const item: unknown = data[i];
    if (!isAsset(item)) throw new Error(`Элемент ${i + 1}: неверный формат актива: ${JSON.stringify(item)}`);
    portfolio.add(item);
}

const lines = portfolio.returnerlines();
for (const line of lines) {
    console.log(line);
}

console.log(`Итого из портфеля: ${portfolio.total()}`);