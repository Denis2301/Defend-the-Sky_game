class Enemy extends MovableObject {
    init(data) {
        super.init(data);
        this.setOrigin(data.origin.x, data.origin.y);
        this.bullet = data.bullet;
        this.bullets = data.bullets || new Bullets(this.scene);
        this.timer = this.scene.time.addEvent({
            delay: this.bullet.delay,
            callback: this.fire,
            callbackScope: this,
            loop: true,
        });
    }
    fire() {
        this.bullets.createFire(this);
    }
    isDead() {
        return this.x < -config.width;
    }
    reset() {
        const data = Enemy.generateAttribute();
        super.reset(data.x, data.y);
        this.setFrame(data.frame);
    }
    static generateAttribute() {
        const x = config.width;
        const y = Phaser.Math.Between(100, config.height - 100);

        return { x, y, frame: "enemy" + Phaser.Math.Between(1, 3) };
    }
    static generate(scene, bullets) {
        let data = Enemy.generateAttribute();

        return new Enemy({
            scene: scene,
            x: data.x,
            y: data.y,
            bullets: bullets,
            texture: "enemy",
            frame: data.frame,
            velocity: -350,
            bullet: {
                delay: 1000,
                texture: "enemyBullet",
                velocity: -750,
            },
            origin: {
                x: 0,
                y: 0.5,
            },
        });
    }
}
