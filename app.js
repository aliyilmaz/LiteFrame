
window.addEventListener("DOMContentLoaded", async () => {

  await LiteFrame.store.init();

  const saved = await LiteFrame.store.load("counter");

  LiteFrame.createApp({
    el: "#app",

    state: {
      count: saved || 0
    },

    template: (state) => `
      <h1>LiteFrame Demo</h1>
      <p>Sayaç: ${state.count}</p>
      <button data-click="inc">Artır</button>
      <button data-click="save">Kaydet</button>
    `,

    methods: {
      inc(state) {
        state.count++;
      },

      async save(state) {
        await LiteFrame.store.save("counter", state.count);
        alert("Kaydedildi!");
      }
    }
  });

});
