class FakeSocket {
  constructor(callback) {
    this.callback = callback;
    this.start();
  }

  start() {
    setInterval(() => {
      const data = {
        time: new Date().toLocaleTimeString(),

        feedersLoad: [
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100
        ],

        losses: Math.random() * 10,

        cosPhi: 0.85 + Math.random() * 0.1,

        event: Math.random() > 0.7 ? "⚠ Перевантаження фідера" : null
      };

      this.callback(data);
    }, 2000);
  }
}