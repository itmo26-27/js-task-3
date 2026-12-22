// Сдайте этот файл. Эмулятор вызовет controlWolf один раз в начале раунда.
async function controlWolf({ eggs, press, waitUntil, now, cooldownMs, initialBasket }) {
  let position = initialBasket;
  let lastPress = -Infinity;

  for await (const egg of eggs) {
    if (egg.basket !== position) {
      await waitUntil(Math.max(now(), lastPress + cooldownMs));
      press(egg.basket);
      position = egg.basket;
      lastPress = now();
    }

    await waitUntil(egg.catchAt);
  }
}
