class Bullets extends Phaser.Physics.Arcade.Group {
    constructor(scene) {
        super(scene.physics.world, scene);
        this.scene = scene;
    }

    createFire(source) {
        let fire = this.getFirstDead();

        if (!fire) {
            fire = Bullet.generate(this.scene, source);
            this.add(fire);
        } else {
            fire.reset(source.x, source.y + 17);
        }

        fire.move();
    }
}
