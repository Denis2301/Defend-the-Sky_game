class GameScene extends Phaser.Scene {
    constructor() {
        super("Game");
    }
    init() {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.score = 0;
    }
    createBackground() {
        this.bg = this.add
            .tileSprite(0, 0, config.width, config.height, "bg")
            .setOrigin(0);
    }
    createText() {
        this.scoreText = this.add.text(100, 150, `Score: 0`, {
            font: "50px CurseCasual",
            color: "#000",
        });
    }
    createSounds() {
        this.sounds = {
            theme: this.sound.add("theme", { volume: 0.3, loop: true }),
            boom: this.sound.add("boom"),
        };
        this.sounds.theme.play();
    }
    addScore() {
        this.score += 1;
        this.scoreText.setText("Score: " + this.score);
    }
    updateMobileControl(pointer) {
        if (pointer.wasTouch) {
            const width = config.width;
            const height = config.height;

            this.mobile.left = false;
            this.mobile.right = false;
            this.mobile.up = false;
            this.mobile.down = false;

            if (pointer.x < width * 0.25) {
                this.mobile.left = true;
            } else if (pointer.x > width * 0.75) {
                this.mobile.right = true;
            }

            if (pointer.y < height * 0.25) {
                this.mobile.up = true;
            } else if (pointer.y > height * 0.75) {
                this.mobile.down = true;
            }
        }
    }
    resetMobileControl() {
        this.mobile.left = false;
        this.mobile.right = false;
        this.mobile.up = false;
        this.mobile.down = false;
    }
    createMobileControls() {
        this.mobile = {
            left: false,
            right: false,
            up: false,
            down: false,
        };

        this.input.on("pointerdown", this.updateMobileControl, this);
        this.input.on("pointerup", this.resetMobileControl, this);
        this.input.on("pointermove", this.updateMobileControl, this);
    }
    create() {
        if (!this.sounds) {
            this.createSounds();
        }
        this.createBackground();
        this.createText();
        this.createMobileControls();
        this.enemies = new Enemies(this);
        this.player = new Player(this);
        this.addOverlap();
        this.createCompleteEvents();
    }
    addOverlap() {
        this.physics.add.overlap(
            this.player.bullets,
            this.enemies,
            this.onOverlap,
            null,
            this
        );
        this.physics.add.overlap(
            this.enemies.bullets,
            this.player,
            this.onOverlap,
            null,
            this
        );
        this.physics.add.overlap(
            this.player,
            this.enemies,
            this.onOverlap,
            null,
            this
        );
    }
    onOverlap(source, target) {
        const player = [source, target].find(
            (item) => item.texture.key === "drone"
        );
        const enemy = [source, target].find(
            (item) => item.texture.key === "enemy"
        );
        const bullet = [source, target].find(
            (item) => item.texture.key === "bullet"
        );
        const enemyBullet = [source, target].find(
            (item) => item.texture.key === "enemyBullet"
        );

        if (bullet && enemy) {
            this.addScore();
            Boom.generate(this, enemy.x, enemy.y);
            this.sounds.boom.play();
        }
        if (enemyBullet && player) {
            Boom.generate(this, player.x, player.y);
            this.sounds.boom.play();
        }
        if (player && enemy) {
            Boom.generate(this, player.x, player.y);
            this.sounds.boom.play();
        }
        -source.setAlive(false);
        target.setAlive(false);
    }
    createCompleteEvents() {
        this.player.once("killed", this.onComplete, this);
        this.events.once("enemies-killed", this.onComplete, this);
    }
    onComplete() {
        this.time.delayedCall(200, () => {
            this.scene.start("Start", {
                score: this.score,
                completed: this.player.active,
            });
        });
    }
    update() {
        this.player.move();
        this.bg.tilePositionX += 1;
    }
}
