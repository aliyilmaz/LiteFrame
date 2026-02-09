
window.addEventListener("DOMContentLoaded", async () => {

  await LiteFrame.store.init();
  const saved = await LiteFrame.store.load("counter");

  LiteFrame.createApp({
    el: "#app",
    templateUrl: "./components/counter.html",

    state: {
      count: saved || 0
    },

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
