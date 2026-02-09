
const LiteFrame = (() => {

  // Reactive system
  function reactive(obj, callback) {
    return new Proxy(obj, {
      set(target, key, value) {
        target[key] = value;
        callback();
        return true;
      }
    });
  }

  // Load HTML template from file
  async function loadTemplate(path) {
    const res = await fetch(path);
    return await res.text();
  }

  // IndexedDB store
  const store = {
    db: null,

    async init() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open("LiteFrameDB", 1);

        req.onupgradeneeded = e => {
          e.target.result.createObjectStore("storage");
        };

        req.onsuccess = e => {
          this.db = e.target.result;
          resolve();
        };

        req.onerror = reject;
      });
    },

    async save(key, value) {
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction("storage", "readwrite");
        tx.objectStore("storage").put(value, key);
        tx.oncomplete = resolve;
        tx.onerror = reject;
      });
    },

    async load(key) {
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction("storage", "readonly");
        const req = tx.objectStore("storage").get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = reject;
      });
    }
  };

  // App creator (file-based UI support)
  async function createApp(options) {
    const el = document.querySelector(options.el);
    const templateHTML = await loadTemplate(options.templateUrl);

    const state = reactive(options.state || {}, render);

    function interpolate(html) {
      return html.replace(/{{\s*(\w+)\s*}}/g, (_, key) => state[key] ?? "");
    }

    function render() {
      el.innerHTML = interpolate(templateHTML);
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
