
class Bullet {
  #x;
  #y;
  #dx;
  #dy;
  #cor;
  #imagem;
  #w;
  #h;

  constructor(x, y, dx, dy, cor, imagem = null, w = 16, h = 16) {
    this.#x = x;
    this.#y = y;
    this.#dx = dx;
    this.#dy = dy;
    this.#cor = cor;
    this.#imagem = imagem;
    this.#w = w;
    this.#h = h;
  }

  get x() { return this.#x; }
  get y() { return this.#y; }
  get dx() { return this.#dx; }
  get dy() { return this.#dy; }
  get cor() { return this.#cor; }
  get imagem() { return this.#imagem; }
  get w() { return this.#w; }
  get h() { return this.#h; }

  set x(valor) { this.#x = valor; }
  set y(valor) { this.#y = valor; }
  set dx(valor) { this.#dx = valor; }
  set dy(valor) { this.#dy = valor; }
  set cor(valor) { this.#cor = valor; }
  set imagem(valor) { this.#imagem = valor; }
  set w(valor) { this.#w = valor; }
  set h(valor) { this.#h = valor; }

  show() {
    if (this.#imagem) {
      image(
        this.#imagem,
        this.#x - this.#w / 2,
        this.#y - this.#h / 2,
        this.#w,
        this.#h
      );
    } else {
      fill(this.#cor);
      circle(this.#x, this.#y, 8);
    }
  }

  automove(speed) {
    this.#x += this.#dx * speed;
    this.#y += this.#dy * speed;
  }
}
