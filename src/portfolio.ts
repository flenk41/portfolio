import { isAsset, type Asset } from "./asset.js"

export class Portfolio {
    private assets: Asset[] = [];
    add(active: Asset) {
        this.assets.push(active);
    }

    total(): number {
        let total = 0;
        for (const asset of this.assets) {
            total += asset.price * asset.amount;
        }
        return total;
    }
}