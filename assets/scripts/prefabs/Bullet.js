class Bullet extends MovableObject {
    isDead() {
        return this.x < -config.width || this.x > config.width;
    }
    static generate(scene, source) {
        return new Bullet({
            scene,
            x: source.x,
            y: source.y + 17,
            velocity: source.bullet.velocity,
            texture: source.bullet.texture,
        });
    }
}
