class Inimigo extends Nave {
  constructor(x, y, cor, l, a, vida, velocidade, intervaloTiro, imagem) {
    super(x, y, cor);

    this.w = l;
    this.h = a;

    this.vida = vida;
    this.velocidade = velocidade;
    this.intervaloTiro = intervaloTiro;

    this.nextShot = millis() + random(1000, 7000) * intervaloTiro;
    this.imagem = imagem;
  }

  show() {
    image(this.imagem, this.xNave, this.yNave, this.w, this.h);
  }

  automove(speed, limit) {
    this.xNave += speed * this.velocidade;

    if (this.xNave > limit) {
      this.xNave = -this.w;
    }
  }
}

// BIGY
class Bigy extends Inimigo {
  constructor(x, y) {
    super(x, y, 'pink', 80, 80, 2, 1, 1, imgBigy);
  }
}

// SMOL
class Smol extends Inimigo {
  constructor(x, y) {
    super(x, y, 'purple', 20, 20, 1, 1, 1.5, imgSmol);
  }
}

// TRESDA
class Tresda extends Inimigo {
  constructor(x, y) {
    super(x, y, 'white', 40, 40, 1, 1, 1, imgTresda);
  }
}

// RAY
class Ray extends Inimigo {
  constructor(x, y) {
    super(x, y, '#f97901', 40, 40, 1, 1, 0.5, imgRay);
  }
}

// SPEED
class Speed extends Inimigo {
  constructor(x, y) {
    super(x, y, '#27ff0a', 40, 40, 1, 3, 1, imgSpeed);
  }
}
