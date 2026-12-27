// Сдайте этот файл. Эмулятор вызовет controlWolf один раз в начале раунда.
async function controlWolf({ eggs, press, waitUntil, now, cooldownMs, initialBasket }) {
  let basket = initialBasket;
  let nextPress = 0;

  for await (const egg of eggs) {
    if (egg.basket !== basket) {
      await waitUntil(nextPress);
      press(egg.basket);
      basket = egg.basket;
      nextPress = now() + cooldownMs;
    }
    await waitUntil(egg.catchAt);
  }
}
