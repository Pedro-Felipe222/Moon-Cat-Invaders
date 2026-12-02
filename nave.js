
class Nave {
  #xNave;
  #yNave;
  #cor;
  #imagem;
  #w;
  #h;
  #imgW;
  #imgH;

  constructor(x, y, cor, imagem = null, escala = 2.5) {
    this.#xNave = x;
    this.#yNave = y;
    this.#cor = cor;
    this.#imagem = imagem;

    this.#w = 20;
    this.#h = 20;

    this.#imgW = this.#w * escala;
    this.#imgH = this.#h * escala;
  }

  get xNave() { return this.#xNave; }
  get yNave() { return this.#yNave; }
  get cor() { return this.#cor; }
  get imagem() { return this.#imagem; }
  get w() { return this.#w; }
  get h() { return this.#h; }
  get imgW() { return this.#imgW; }
  get imgH() { return this.#imgH; }

  set xNave(valor) { this.#xNave = valor; }
  set yNave(valor) { this.#yNave = valor; }
  set cor(valor) { this.#cor = valor; }
  set imagem(valor) { this.#imagem = valor; }
  set w(valor) { this.#w = valor; }
  set h(valor) { this.#h = valor; }
  set imgW(valor) { this.#imgW = valor; }
  set imgH(valor) { this.#imgH = valor; }

  show() {
    if (this.#imagem) {
      image(
        this.#imagem,
        this.#xNave - (this.#imgW - this.#w) / 2,
        this.#yNave - (this.#imgH - this.#h) / 2,
        this.#imgW,
        this.#imgH
      );
    } else {
      fill(this.#cor);
      square(this.#xNave, this.#yNave, 20);
    }
  }
}
