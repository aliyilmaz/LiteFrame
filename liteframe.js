
const LiteFrame = (() => {

  // Reactive state system
  function reactive(obj, callback) {
    return new Proxy(obj, {
      set(target, key, value) {
        target[key] = value;
        callback();
        return true;
      }
    });
  }

  // Simple IndexedDB wrapper
  const store = {
    db: null,

    async init() {
      return new Promise((resolve, reject) => {
        const request = indexedDB.open("LiteFrameDB", 1);

        request.onupgradeneeded = (e) => {
          const db = e.target.result;
          db.createObjectStore("storage");
        };

        request.onsuccess = (e) => {
          this.db = e.target.result;
          resolve();
        };

        request.onerror = reject;
      });
    },

    async save(key, value) {
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction("storage", "readwrite");
        const store = tx.objectStore("storage");
        store.put(value, key);
        tx.oncomplete = resolve;
        tx.onerror = reject;
      });
    },

    async load(key) {
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction("storage", "readonly");
        const store = tx.objectStore("storage");
        const req = store.get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = reject;
      });
    }
  };

  // App creator
  function createApp(options) {
    const el = document.querySelector(options.el);

    const state = reactive(options.state || {}, render);

    function render() {
      el.innerHTML = options.template(state);
      bindEvents();
    }

    function bindEvents() {
      el.querySelectorAll("[data-click]").forEach(btn => {
        const fn = btn.getAttribute("data-click");
        btn.onclick = () => options.methods[fn](state);
      });
    }

    render();

    return { state };
  }

  return {
    createApp,
    store
  };

})();
