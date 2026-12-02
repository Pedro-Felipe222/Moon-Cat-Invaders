
class Inimigo extends Nave {
  #vida;
  #velocidade;
  #intervaloTiro;
  #direcao;
  #nextShot;

  constructor(x, y, cor, l, a, vida, velocidade, intervaloTiro, imagem, escala = 1, direcao = 1) {
    super(x, y, cor, imagem);

    this.w = l;
    this.h = a;

    this.#vida = vida;
    this.#velocidade = velocidade;
    this.#intervaloTiro = intervaloTiro;

    this.imgW = l * escala;
    this.imgH = a * escala;
    this.#direcao = direcao;

    this.#nextShot = millis() + random(1000, 7000) * intervaloTiro;
  }

  get vida() { return this.#vida; }
  get velocidade() { return this.#velocidade; }
  get intervaloTiro() { return this.#intervaloTiro; }
  get direcao() { return this.#direcao; }
  get nextShot() { return this.#nextShot; }

  set vida(valor) { this.#vida = valor; }
  set velocidade(valor) { this.#velocidade = valor; }
  set intervaloTiro(valor) { this.#intervaloTiro = valor; }
  set direcao(valor) { this.#direcao = valor; }
  set nextShot(valor) { this.#nextShot = valor; }

  show() {
    image(
      this.imagem,
      this.xNave - (this.imgW - this.w) / 2,
      this.yNave - (this.imgH - this.h) / 2,
      this.imgW,
      this.imgH
    );
  }

  automove(speed, limit) {
    this.xNave += speed * this.velocidade * this.direcao;

    if (this.direcao == 1 && this.xNave > limit + 10) {
      this.xNave = -this.w;
    }

    if (this.direcao == -1 && this.xNave < -this.w - 10) {
      this.xNave = limit;
    }
  }
}



class Bigy extends Inimigo {
  constructor(x, y) {
    super(x, y, 'pink', 80, 80, 4, 1, 1, imgBigy, 1.5, 1);
  }
}

class Smol extends Inimigo {
  constructor(x, y) {
    super(x, y, 'purple', 20, 20, 1, 1, 1.5, imgSmol, 2, -1);
  }
}

class Tresda extends Inimigo {
  constructor(x, y) {
    super(x, y, 'white', 40, 40, 1, 1, 1, imgTresda, 1.5, 1);
  }
}

class Ray extends Inimigo {
  constructor(x, y) {
    super(x, y, 'red', 40, 40, 1, 0.5, 0.3, imgRay, 1.5, -1);
  }
}

class Speed extends Inimigo {
  constructor(x, y) {
    super(x, y, '#27ff0a', 40, 40, 1, 3, 1.5, imgSpeed, 1.5, 1);
  }
}


class Tracker extends Inimigo {
  constructor(x, y) {
    super(x, y, "#f97901", 40, 40, 2, 0.23, 999999, imgTracker, 1.5);
  }

  automove() {
    // Centro do Tracker
    let centroX = this.xNave + this.w / 2;
    let centroY = this.yNave + this.h / 2;

    // Centro do jogador
    let jogadorX = player.xNave + 10;
    let jogadorY = player.yNave + 10;

    // Direção até o jogador
    let dx = jogadorX - centroX;
    let dy = jogadorY - centroY;

    let distancia = sqrt(dx * dx + dy * dy);

    // Move lentamente na direção do jogador
    if (distancia > 0) {
      this.xNave += (dx / distancia) * this.velocidade;
      this.yNave += (dy / distancia) * this.velocidade;
    }
  }
}
