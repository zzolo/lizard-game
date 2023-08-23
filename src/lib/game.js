import Phaser from "phaser";
import lizardUrl from '$assets/Lizard - cropped - 500.png';

// Initialize game
function initializeGame(width, height, element) {
  console.log('hi');
  let engine = new Phaser.Game({
    type: Phaser.AUTO,
    parent: element,
    width: width,
    height: height,
    backgroundColor: 'rgba(100,0,0,0)',
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 200 }
      }
    },
    scene: {
      preload: defaultScenePreload,
      create: defaultSceneCreate
    }
  });

  return engine;
}

// Default scene reload function
function defaultScenePreload() {
  let engine = this;
  console.log(engine);
  engine.load.image('lizard', lizardUrl);
}

// Default scene create
function defaultSceneCreate() {
  let engine = this;

  engine.add.image(10, 10, 'lizard');

  let lizard = engine.physics.add.image(400, 100, 'lizard');
  lizard.setVelocity(100, 200);
  lizard.setBounce(1, 1);
  lizard.setCollideWorldBounds(true);
}


export {
  initializeGame
};