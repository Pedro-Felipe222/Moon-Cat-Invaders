class Orb {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.r = 7;
      this.speed = 1.5;
    }
  
    show() {
      if (frameCount % 10 < 7) {
        fill("#27ff0a");
        noStroke();
        circle(this.x, this.y, this.r * 2);
      }
    }
  
    automove() {
      this.y += this.speed+3;
    }
  }