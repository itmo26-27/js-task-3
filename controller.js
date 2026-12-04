// Сдайте этот файл. Эмулятор вызовет controlWolf один раз в начале раунда.
async function controlWolf({ eggs, press, waitUntil, now, cooldownMs, initialBasket }) {
    let currentBasket = initialBasket;
    let lastPressAt = -Infinity;
    for await (const egg of eggs) {
        if (egg.basket != currentBasket) {
            await waitUntil(Math.max(now(), lastPressAt + cooldownMs));
            press(egg.basket);
            lastPressAt = now();
            currentBasket = egg.basket;
        }
        await waitUntil(egg.catchAt);
        // egg.basket — куда летит яйцо, egg.catchAt — когда его нужно поймать.
        // Замените вывод в консоль своим управлением волком.
        console.log(now(), egg.basket, egg.catchAt);
    }
}
