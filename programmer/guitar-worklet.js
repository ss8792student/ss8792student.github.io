/* My RingBuffer and GuitarString classes from Java, translated to JavaScript.
   This file makes the sound, one sample at a time. */

class RingBuffer {
  constructor(capacity) { this.data = new Float64Array(capacity); this.first = 0; this.last = 0; this.size = 0; }
  isEmpty() { return this.size === 0; }
  isFull() { return this.size === this.data.length; }
  enqueue(x) {
    if (this.isFull()) throw new Error("full");
    this.data[this.last] = x;
    this.last = (this.last + 1) % this.data.length;
    this.size++;
  }
  dequeue() {
    if (this.isEmpty()) throw new Error("empty");
    const num = this.data[this.first];
    this.first = (this.first + 1) % this.data.length;
    this.size--;
    return num;
  }
  peek() { if (this.isEmpty()) throw new Error("empty"); return this.data[this.first]; }
}

class GuitarString {
  constructor(frequency) {
    this.size = Math.ceil(sampleRate / frequency);
    this.buffer = new RingBuffer(this.size);
    for (let i = 0; i < this.size; i++) this.buffer.enqueue(0);
  }
  pluck() {
    for (let i = 0; i < this.size; i++) { this.buffer.dequeue(); this.buffer.enqueue(Math.random() - .5); }
  }
  tic() {
    const num1 = this.buffer.dequeue();
    const num2 = this.buffer.peek();
    this.buffer.enqueue(((num1 + num2) / 2) * .994);
  }
  sample() { return this.buffer.peek(); }
}

registerProcessor("guitar", class extends AudioWorkletProcessor {
  constructor() {
    super();
    this.strings = [];
    for (let i = 0; i < 37; i++) this.strings.push(new GuitarString(440 * Math.pow(1.05956, i - 24)));
    this.wave = new Float32Array(1024);
    this.at = 0;
    this.port.onmessage = e => this.strings[e.data].pluck();
  }
  process(inputs, outputs) {
    const out = outputs[0][0];
    for (let n = 0; n < out.length; n++) {
      let s = 0;
      for (const string of this.strings) s += string.sample();
      out[n] = Math.max(-1, Math.min(1, s * .7));
      for (const string of this.strings) string.tic();
      this.wave[this.at++] = s;
      if (this.at === this.wave.length) { this.port.postMessage(this.wave.slice()); this.at = 0; }
    }
    return true;
  }
});
