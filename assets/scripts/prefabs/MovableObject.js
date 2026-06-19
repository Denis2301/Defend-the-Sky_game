class MovableObject extends Phaser.GameObjects.Sprite {
    constructor(data) {
        super(data.scene, data.x, data.y, data.texture, data.frame);
        this.init(data);
    }

    init(data) {
        this.setOrigin(0, 0.5);
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
        this.velocity = data.velocity;

        this.body.setSize(this.width * 0.5, this.height * 0.5);
        this.body.setOffset(this.width * 0.25, this.height * 0.25);

        this.body.enable = true;
        this.scene.events.on("update", this.update, this);
    }
    move() {
        this.body.setVelocityX(this.velocity);
    }
    setAlive(status) {
        this.body.enable = status;

        this.setActive(status);
        this.setVisible(status);
        if (this.timer) {
            this.timer.paused = !status;
        }
        if (status == false) {
            this.emit("killed");
        }
    }
    reset(x, y) {
        this.x = x;
        this.y = y;

        this.setAlive(true);
    }
    isDead() {
        return false;
    }
    update() {
        if (this.active && this.isDead()) {
            this.setAlive(false);
        }
    }
}
