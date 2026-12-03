export interface Asset {
    ticker: string,
    amount: number,
    priceBuy: number
};

export function isAsset(x: unknown): x is Asset {
    if (typeof x === "object" && x !== null) {
        return "ticker" in x && typeof x.ticker === "string"
            && "amount" in x && typeof x.amount === "number"
            && "priceBuy" in x && typeof x.priceBuy === "number";
    }
    return false;
}

export function parseAsset(json: string): Asset[] {
    const asset: Asset[] = [];
    const data: unknown = JSON.parse(json);
    if (!Array.isArray(data)) throw new Error("Ожидался массив активов");


    for (let i = 0; i < data.length; i++) {
        const item: unknown = data[i];
        if (!isAsset(item)) throw new Error(`Элемент ${i + 1}: неверный формат актива: ${JSON.stringify(item)}`);
        asset.push(item);
    }

    return asset;
}