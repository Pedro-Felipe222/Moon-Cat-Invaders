class Nave {
  constructor(x, y, cor, imagem = null, escala = 2.5) {
    this.xNave = x;
    this.yNave = y;
    this.cor = cor;
    this.imagem = imagem;

    // Hitbox
    this.w = 20;
    this.h = 20;

    // Tamanho visual
    this.imgW = this.w * escala;
    this.imgH = this.h * escala;
  }

  show() {
    if (this.imagem) {
      image(
        this.imagem,
        this.xNave - (this.imgW - this.w) / 2,
        this.yNave - (this.imgH - this.h) / 2,
        this.imgW,
        this.imgH
      );
    } else {
      fill(this.cor);
      square(this.xNave, this.yNave, 20);
    }
  }
}