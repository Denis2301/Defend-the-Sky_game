class Boom extends Phaser.GameObjects.Sprite {
    constructor(data) {
        super(data.scene, data.x, data.y, "boom", "boom1");
        this.scene = data.scene;
        this.scene.add.existing(this);

        if (!this.scene.anims.exists("boom")) {
            const frames = this.scene.anims.generateFrameNames("boom", {
                prefix: "boom",
                start: 1,
                end: 3,
            });
            this.scene.anims.create({
                key: "boom",
                frames,
                frameRate: 20,
                repeat: 0,
            });
        }

        this.play("boom");

        this.once("animationcomplete", () => {
            this.destroy();
        });
    }
    static generate(scene, x, y) {
        return new Boom({ scene, x, y });
    }
}
