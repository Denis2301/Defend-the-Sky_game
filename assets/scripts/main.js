let config = {
    type: Phaser.CANVAS,
    width: 1024,
    height: 1536,
    scene: [BootScene, PreloadScene, StartScene, GameScene],
    timeout: 30,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    physics: {
        default: "arcade",
        arcade: { debug: false },
    },
    fps: {
        target: 20,
    },
};

const game = new Phaser.Game(config);
