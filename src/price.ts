export async function getPrice(name: string): Promise<number> {
    const resMOEX = await fetch(`http://iss.moex.com/iss/engines/stock/markets/shares/boards/TQBR/securities/${name}.json?iss.meta=off&iss.only=marketdata&marketdata.columns=SECID,LAST`)
    const json = await resMOEX.json();
    return json.marketdata.data[0][1];
}

