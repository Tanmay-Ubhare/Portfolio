// Fiber 9 expects Clock's mutable elapsedTime and a single delta read per frame.
// Only Fiber imports this adapter. All three.js classes share the original module.
export * from "three";
import { Timer } from "three";

export class Clock {
  private readonly timer = new Timer();
  elapsedTime = 0;
  oldTime = 0;
  running = false;

  constructor(public autoStart = true) {}

  start() {
    this.timer.reset();
    this.elapsedTime = 0;
    this.running = true;
  }

  stop() {
    this.running = false;
    this.autoStart = false;
  }

  getDelta() {
    if (!this.running) {
      if (this.autoStart) this.start();
      return 0;
    }
    this.timer.update();
    const delta = this.timer.getDelta();
    this.elapsedTime += delta;
    return delta;
  }

  getElapsedTime() {
    return this.elapsedTime;
  }
}
