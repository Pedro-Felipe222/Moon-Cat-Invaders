class Bullet {
  constructor(x, y, dx, dy, cor, imagem = null, w = 16, h = 16) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.cor = cor;
    this.imagem = imagem;
    this.w = w;
    this.h = h;
  }

  show() {
    if (this.imagem) {
      image(
        this.imagem,
        this.x - this.w / 2,
        this.y - this.h / 2,
        this.w,
        this.h
      );
    } else {
      fill(this.cor);
      circle(this.x, this.y, 8);
    }
  }

  automove(speed) {
    this.x += this.dx * speed;
    this.y += this.dy * speed;
  }
}