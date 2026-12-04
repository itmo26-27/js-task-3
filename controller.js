// Сдайте этот файл. Эмулятор вызовет controlWolf один раз в начале раунда.
async function controlWolf({ eggs, press, waitUntil, now, cooldownMs, initialBasket }) {
  let basket = initialBasket;
  let lastPress = -Infinity;
  let lastCatch = -Infinity;

  for await (const egg of eggs) {
    if (egg.basket !== basket) {
      const earliest = Math.max(lastPress + cooldownMs, lastCatch);
      const latest = egg.catchAt - 10;
      if (earliest <= latest) {
        if (earliest > now()) await waitUntil(earliest);
        press(egg.basket);
        basket = egg.basket;
        lastPress = now();
      }
    }
    lastCatch = egg.catchAt;
  }
}
