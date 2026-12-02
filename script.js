var fundoTela;
var imgBigy;
var imgSmol;
var imgTresda;
var imgRay;
var imgSpeed;
var imgTracker;
var bala;
var balaInimiga;
var jogador;
var powerUp;
var imgMelhoria;

var somTiro;
var derrota;
var vitoria;
var cura;
var hit;

var player;
var enemies = [];

var shot = [];
var badguysBullets = [];
var orbs = [];
var melhoria = [];

// Munição do jogador
var ammunitionCount = 4;
var maxAmmo = 4;

var lastShot = -3000;
var reloadTime = 2000;

var lives = 3;
var gameOver = false;
var venceu = false;

var damageEffect = false;
var damageEffectStart = 0;
var score = 0;

let tempo = 0;
let tempoInicio = 0;
var invulneravelAte = 0;

var tela = "menu";
let jogoCarregado = false;
//let jogoCarregado = false;

// CARREGAMENTO E CONFIGURAÇÃO

async function setup() {
  createCanvas(600, 700);

  fundoTela = await loadImage('assets/back.jpg');
  imgBigy = await loadImage('assets/bigy.png');
  imgSmol = await loadImage('assets/smol.png');
  imgTresda = await loadImage('assets/tresda.png');
  imgRay = await loadImage('assets/ray.png');
  imgSpeed = await loadImage('assets/speed.png');
  imgTracker = await loadImage("assets/tracker.png");
  bala = await loadImage("assets/bala.png");
  balaInimiga = await loadImage("assets/balainimiga.png");
  jogador = await loadImage("assets/jogador.png");
  powerUp = await loadImage("assets/powerup.png");
  imgMelhoria = await loadImage("assets/melhoria.png")

  somTiro = await loadSound('assets/somtiro.mp3');
  derrota = createAudio('assets/derrota.wav');
  vitoria = createAudio('assets/vitória.wav');
  cura = createAudio('assets/cura.wav')
  golpeado = createAudio('assets/hit.wav')

  fonte = await loadFont("assets/Daydream.otf");

  player = new Nave(300, 650, 'red', jogador);

  jogoCarregado = true;
}

function criarLevel(){
  tempoInicio = millis()
  enemies = [];
  shot = [];
  badguysBullets = [];

  // TRACKERS
  y=-30
  for (let i = 0; i < 6; i++) {
    enemies.push(new Tracker(10 + i * 95, y));
    y = -30 + random(0, 20);
  }

  //BIGY
  let x = random(10, 40);
  y=350
  for (let i = 0; i < 4; i++) {
    enemies.push(new Bigy(x, y));
    x += random(150, 250);
    y = 350 + random(0, 20);
  }

  //SMOL
  x = random(10, 70);
  y= 300
  for (let i = 0; i < 6; i++) {
    enemies.push(new Smol(x, y));
    x += random(75, 130);
    y = 300 + random(0, 20);
  }

  //TRESDA
  x = random(10, 30);
  y = 230;
  for (let i = 0; i < 6; i++) {
    enemies.push(new Tresda(x, y));
    x += random(75, 130);
    y = 230 + random(0, 20);
  }

  //RAY
  x = random(10, 30);
  y = 160;
  for (let i = 0; i < 6; i++) {
    enemies.push(new Ray(x, y));
    x += random(75, 130);
    y = 160 + random(0, 20);
  }

  //SPEED
  x = random(10, 30);
  y = 90;
  for (let i = 0; i < 6; i++) {
    enemies.push(new Speed(x, y));
    x += random(75, 130);
    y = 90 + random(0, 20);
  }
}
// DESENHO DO JOGO

function draw() {
  background(fundoTela);

  textFont(fonte)
  if (gameOver) {
    fill(255, 0, 0, 80);
    rect(0, 0, width, height);
    fill('red');
    textSize(25);
    textAlign(CENTER, CENTER);

    text('GAME OVER', width / 2, height / 2);

    textSize(13);
    fill('white');
    text('Aperte "R" para recomecar', width / 2, height / 2 + 50);

    return;
  }

  tempo = int((millis() - tempoInicio) / 1000);
  if (venceu) {
    fill(0, 0, 0, 150);
    rect(0, 0, width, height);
    fill('#0094f0');
    textSize(25);
    textAlign(CENTER, CENTER);

    text('Voce venceu', width / 2, height / 2);

    textSize(13);
    fill('white');
    text('Pontuacao: ' + score, width / 2, height / 2 + 50);
    return;
  }
  
  if(tela =="menu"){
    fill(0, 0, 0, 150);
    rect(0, 0, width, height);
    fill('purple');
    textSize(25);
    textAlign(CENTER, CENTER);

    text('Moon-Cat Invaders', width / 2, height / 2);

    textSize(13);
    fill('white');
    text('Aperte espaco para jogar', width / 2, height / 2 + 300);
    return;
  }
  
  if(tela=="jogo"){
    // Jogador
    if (millis() >= invulneravelAte || frameCount % 10 < 7) {
      player.show();
    }

    // Inimigos
    drawEnemies();

    updateEnemyShooting();

    drawOrbs();
    orbCollision();
    removeOrbs();

    drawMelhoria();
    melhoriaCollision();
    removeMelhoria();

    // Controles
    gameControls();

    trackerCollision();

    // Tiros do jogador
    drawBullets();
    collision();
    removeBullets();

    // Recarga do jogador
    reloadWeapon();

    // Tiros do inimigo
    drawBadGuysBullets();
    playerCollision();
    drawDamageEffect();
    removeBadGuysBullets();

    fill('white');
    textSize(15);
    textAlign(RIGHT);
    text(tempo + ' ◷', 580, 32);
    /*
    text(enemies.length, 580, 100);
    text(orbs.length, 580, 120);
    text(melhoria.length, 580, 140);
    text(badguysBullets.length, 580, 160);
    text(shot.length, 580, 180);
    */
    text(score + ' ✦︎', 580, 62);
    textAlign(LEFT);
    textSize(30);
    text('❤︎'.repeat(lives), 20, 42);
    textSize(66);
    if (ammunitionCount > 0) {
      text('⁍'.repeat(ammunitionCount), 20, 72);
    } else {
      textSize(12);
      text('Recarregando...', 20, 68);
    }
    if(enemies.length === 0 && !venceu){
      venceu = true;
      vitoria.play();
    }
  }
}
// CONTROLES DO JOGADOR

//espaço
function keyPressed() {
  if (keyIsPressed) {
    userStartAudio();
  }
  if (keyCode === 32 && tela == "menu") {
    criarLevel()
    tempo = int((millis() - tempoInicio) / 1000);
    tela = "jogo";
  }

  else if (keyCode === 32) {
    if (ammunitionCount > 0) {
      somTiro.rate(random(0.9, 1.2));
      somTiro.play();
      let b = new Bullet(
        player.xNave + 10,
        player.yNave,
        0,
        -1,
        'white',
        bala,
        16,
        16
      );

      shot.push(b);

      ammunitionCount--;

      if (ammunitionCount === 0) {
        lastShot = millis();
      }
    }
  }
  //reiniciar
  if (keyCode === 82) {
    venceu = false;
    gameOver = false;
    jogoCarregado = false;
    criarLevel();
    melhoria = []
    orbs = []
    score = 0;
    ammunitionCount = 4;
    maxAmmo = 4;
    gameOver = false;
    venceu = false;
    invulneravelAte = millis() + 1000
    lives = 3;
  }
}

function gameControls() {
  if ((keyIsDown(RIGHT_ARROW) || keyIsDown('d') || keyIsDown('D')) && player.xNave < 580) {
    player.xNave += 3;
  }

  if ((keyIsDown(LEFT_ARROW) || keyIsDown('a') || keyIsDown('A')) && player.xNave > 0) {
    player.xNave -= 3;
  }
}

// TIROS DO JOGADOR

function drawBullets() {
  for (let i = 0; i < shot.length; i++) {
    shot[i].show();

    shot[i].automove(4);
  }
}

function removeBullets() {
  for (let i = shot.length - 1; i >= 0; i--) {
    if (shot[i].y < -5) {
      shot.splice(i, 1);
    }
  }
}

// RECARGA DO JOGADOR

function reloadWeapon() {
  if (ammunitionCount === 0) {
    if (millis() - lastShot >= reloadTime) {
      ammunitionCount = maxAmmo;
    }
  }
}

// TIROS DO INIMIGO

function badGuyShot(enemy) {
  tocarTiro()
  
  let b = new Bullet(
    enemy.xNave + enemy.w / 2,
    enemy.yNave + enemy.h,
    0,
    1,
    'orange',
    balaInimiga,
    16,
    16
  );

  badguysBullets.push(b);

  // Define o próximo tiro desse inimigo
  enemy.nextShot = millis() + random(6000, 10000) * enemy.intervaloTiro;
}

function drawBadGuysBullets() {
  for (let i = 0; i < badguysBullets.length; i++) {
    badguysBullets[i].show();

    badguysBullets[i].automove(4);
  }
}

function removeBadGuysBullets() {
  for (let i = badguysBullets.length - 1; i >= 0; i--) {
    if (badguysBullets[i].y > height + 10) {
      badguysBullets.splice(i, 1);
    }
  }
}

function collision() {
  for (let i = shot.length - 1; i >= 0; i--) {
    for (let j = enemies.length - 1; j >= 0; j--) {
      let hit = collideRectCircle(
        enemies[j].xNave,
        enemies[j].yNave,
        enemies[j].w,
        enemies[j].h,
        shot[i].x,
        shot[i].y,
        5
      );

      if (hit) {
        // Diminui a vida do inimigo
        enemies[j].vida--;

        // Remove o tiro do jogador
        shot.splice(i, 1);

        // Remove o inimigo quando sua vida chegar a zero
        if (enemies[j].vida <= 0) {
          //chance orbe
          if (random() < 0.08) {
            orbs.push(new Orb(
              enemies[j].xNave + enemies[j].w / 2,
              enemies[j].yNave + enemies[j].h / 2,
              powerUp
            ));
          }
          else if (random() < 0.08) {
            melhoria.push(new Melhoria(
              enemies[j].xNave + enemies[j].w / 2,
              enemies[j].yNave + enemies[j].h / 2,
              imgMelhoria
            ));
          }
          score += 100;
          enemies.splice(j, 1);
        }

        break;
      }
    }
  }
}

function playerCollision() {
  for (let i = badguysBullets.length - 1; i >= 0; i--) {
    let hit = collideRectCircle(
      player.xNave,
      player.yNave,
      20,
      20,
      badguysBullets[i].x,
      badguysBullets[i].y,
      5
    );
    if (hit) {  
      if (millis() >= invulneravelAte) {
        if(lives>1){
          golpeado.play();
        }
        lives--;
        score -= 400;
        damageEffect = true;
        damageEffectStart = millis();

        // Ativa invencibilidade por 1 segundo
        invulneravelAte = millis() + 1000;
      }

      badguysBullets.splice(i, 1);

      if (lives <= 0){
        gameOver = true;
        derrota.play();
      }
    }
  }
}

function drawDamageEffect() {
  if (damageEffect) {
    fill(255, 0, 0, 80);
    rect(0, 0, width, height);

    if (millis() - damageEffectStart >= 250) {
      damageEffect = false;
    }
  }
}

function drawEnemies() {
  for (let i = 0; i < enemies.length; i++) {
    enemies[i].show();
    enemies[i].automove(1, width);
  }
}

function updateEnemyShooting() {
  for (let i = 0; i < enemies.length; i++) {
    if (millis() >= enemies[i].nextShot) {
      badGuyShot(enemies[i]);
    }
  }
}

function trackerCollision() {
  for (let i = enemies.length - 1; i >= 0; i--) {

    // Verifica se o inimigo é um Tracker
    if (enemies[i] instanceof Tracker) {

      // Verifica colisão com o jogador
      if (collideRectRect(
        enemies[i].xNave,
        enemies[i].yNave,
        enemies[i].w,
        enemies[i].h,
        player.xNave,
        player.yNave,
        20,
        20
      )) {

        // Só recebe dano se não estiver invulnerável
        if (millis() >= invulneravelAte) {
          if(lives>1){
            golpeado.play();
          }
          lives--;
          damageEffect = true;
          damageEffectStart = millis();
          invulneravelAte = millis() + 1000;
          enemies.splice(i, 1);
          if (lives <= 0){
            gameOver = true;
            derrota.play();
          }
        }        
      }
    }
  }
}

function drawOrbs() {
  for (let i = 0; i < orbs.length; i++) {
    orbs[i].automove();
    orbs[i].show();
  }
}

function orbCollision() {
  for (let i = orbs.length - 1; i >= 0; i--) {

    if (collideRectCircle(
      player.xNave,
      player.yNave,
      20,
      20,
      orbs[i].x,
      orbs[i].y,
      orbs[i].r * 2
    )) {
      lives++;
      cura.play();
      cura.elt.preservesPitch = false;
      cura.speed(random(0.7, 1.2)); 
      orbs.splice(i, 1);
    }
  }
}

function removeOrbs() {
  for (let i = orbs.length - 1; i >= 0; i--) {
    if (orbs[i].y > height + orbs[i].r) {
      orbs.splice(i, 1);
    }
  }
}

function drawMelhoria() {
  for (let i = 0; i < melhoria.length; i++) {
    melhoria[i].automove();
    melhoria[i].show();
  }
}

function melhoriaCollision() {
  for (let i = melhoria.length - 1; i >= 0; i--) {

    if (collideRectCircle(
      player.xNave,
      player.yNave,
      20,
      20,
      melhoria[i].x,
      melhoria[i].y,
      melhoria[i].r * 2
    )) {
      maxAmmo++;
      ammunitionCount++;
      cura.play();
      cura.elt.preservesPitch = false;
      cura.speed(random(0.7, 1.2)); 
      melhoria.splice(i, 1);
    }
  }
}

function removeMelhoria() {
  for (let i = melhoria.length - 1; i >= 0; i--) {
    if (melhoria[i].y > height + melhoria[i].r) {
      melhoria.splice(i, 1);
    }
  }
}

function tocarTiro() {
  let s = createAudio('assets/somtiroinimigo.mp3');
  s.elt.preservesPitch = false;
  s.speed(random(0.8, 1.5));
  s.volume(0.3)
  s.play();
  
  // Remove o elemento da página assim que o som terminar
  s.onended(() => s.remove());
}