class Enemies extends Phaser.Physics.Arcade.Group {
    constructor(scene) {
        super(scene.physics.world, scene);
        this.scene = scene;
        this.countMax = GAME_SETTINGS.dronesCount;
        this.counter = 0;
        this.bullets = new Bullets(this.scene);
        this.countKilled = 0;
        this.timer = this.scene.time.addEvent({
            delay: 1000,
            callback: this.onTimerTick,
            callbackScope: this,
            loop: true,
        });
    }

    onTimerTick() {
        if (this.counter < this.countMax) {
            this.createEnemy();
        } else {
            this.timer.remove();
        }
        this.counter += 1;
    }
    onEnemyKilled() {
        this.countKilled += 1;
        if (this.countKilled >= this.countMax) {
            this.scene.events.emit("enemies-killed");
        }
    }
    createEnemy() {
        let enemy = this.getFirstDead();
        if (!enemy) {
            enemy = Enemy.generate(this.scene, this.bullets);
            enemy.on("killed", this.onEnemyKilled, this);
            this.add(enemy);
        } else {
            enemy.reset();
        }
        enemy.move();
    }
}
