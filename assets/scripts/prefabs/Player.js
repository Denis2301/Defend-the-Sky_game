class Player extends Enemy {
    constructor(scene) {
        super({
            scene,
            x: 200,
            y: config.height / 2,
            texture: "drone",
            frame: "drone1",
            velocity: 750,
            bullet: {
                delay: 500,
                texture: "bullet",
                velocity: 1000,
            },
            origin: {
                x: 0.6,
                y: 0.5,
            },
        });
        const frames = this.scene.anims.generateFrameNames("drone", {
            prefix: "drone",
            start: 1,
            end: 4,
        });
        this.scene.anims.create({
            key: "rotation",
            frames,
            frameRate: 2000,
            repeat: -1,
        });
        this.play("rotation");
    }
    move() {
        this.body.setVelocity(0);
        if (this.scene.cursors.left.isDown || this.scene.mobile.left) {
            this.body.setVelocityX(-this.velocity);
        } else if (this.scene.cursors.right.isDown || this.scene.mobile.right) {
            this.body.setVelocityX(this.velocity);
        }
        if (this.scene.cursors.up.isDown || this.scene.mobile.up) {
            this.body.setVelocityY(-this.velocity);
        } else if (this.scene.cursors.down.isDown || this.scene.mobile.down) {
            this.body.setVelocityY(this.velocity);
        }
    }
}
