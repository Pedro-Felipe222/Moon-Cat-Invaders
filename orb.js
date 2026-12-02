
class Orb {
  #x;
  #y;
  #r;
  #speed;
  #imagem;

  constructor(x, y, imagem) {
    this.#x = x;
    this.#y = y;
    this.#r = 11;
    this.#speed = 1.5;
    this.#imagem = imagem;
  }

  get x() { return this.#x; }
  get y() { return this.#y; }
  get r() { return this.#r; }
  get speed() { return this.#speed; }
  get imagem() { return this.#imagem; }

  set x(valor) { this.#x = valor; }
  set y(valor) { this.#y = valor; }
  set r(valor) { this.#r = valor; }
  set speed(valor) { this.#speed = valor; }
  set imagem(valor) { this.#imagem = valor; }

  show() {
    if (frameCount % 10 < 7) {
      image(
        this.#imagem,
        this.#x - this.#r,
        this.#y - this.#r,
        this.#r * 2,
        this.#r * 2
      );
    }
  }

  automove() {
    this.#y += this.#speed + 3;
  }
}
