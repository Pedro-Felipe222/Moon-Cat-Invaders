class Melhoria extends Orb {
    constructor(x, y, imagem) {
      super(x, y, imagem);
      this.r = 11;
      this.speed = 1.5;
    }

    show() {
        if (frameCount % 10 < 7) {
          image(
            this.imagem,
            this.x - this.r,
            this.y - this.r,
            this.r * 2,
            this.r * 2
          );
        }
      }
    
      automove() {
        this.y += this.speed+3;
      }
}