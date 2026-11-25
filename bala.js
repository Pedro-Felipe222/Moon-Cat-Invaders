class Bullet {
  constructor(x, y, dx, dy, cor) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.cor = cor;
  }

  show() {
    fill(this.cor);
    circle(this.x, this.y, 8);
  }

  automove(speed) {
    this.x += this.dx * speed;
    this.y += this.dy * speed;
  }
}
