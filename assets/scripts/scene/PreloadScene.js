class PreloadScene extends Phaser.Scene {
    constructor() {
        super("Preload");
    }
    createBackground() {
        this.add.sprite(0, 0, "bg").setOrigin(0);
    }
    preload() {
        this.createBackground();
        const loadingBar = new LoadingBar(this);
        this.preloadAssets();
    }
    preloadAssets() {
        this.load.atlas(
            "drone",
            "assets/sprites/drone.png",
            "assets/sprites/drone.json"
        );
        this.load.atlas(
            "enemy",
            "assets/sprites/enemy.png",
            "assets/sprites/enemy.json"
        );
        this.load.atlas(
            "boom",
            "assets/sprites/boom.png",
            "assets/sprites/boom.json"
        );

        this.load.audio("theme", "assets/sounds/theme.mp3");
        this.load.audio("boom", "assets/sounds/boom.mp3");

        this.load.image("bullet", "assets/sprites/bullet.png");
        this.load.image("enemyBullet", "assets/sprites/enemyBullet.png");
    }
    create() {
		this.scene.start("Start");
    }
}
