import { isAsset, type Asset } from "./asset.js"

export class Portfolio {
    private assets: Asset[] = [];
    add(active: Asset) {
        this.assets.push(active);
    }

    total(): number {
        let total = 0;
        for (const asset of this.assets) {
            total += asset.priceBuy * asset.amount;
        }
        return total;
    }

    returnerlines() {
        let active: string[] = [];
        for (const asset of this.assets) {
            active.push(`${asset.ticker} : ${(asset.amount * asset.priceBuy).toFixed(2)}`);
        }
        return active;
    }
}