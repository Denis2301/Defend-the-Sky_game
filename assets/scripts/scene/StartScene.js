class StartScene extends Phaser.Scene {
    constructor() {
        super("Start");
        this.centerX = config.width / 2;
        this.centerY = config.height / 2;
    }
    createBackground() {
        this.add.sprite(0, 0, "bg").setOrigin(0);
    }
    createText(data) {
        this.add.text(this.centerX - 210, this.centerY - 50, `Tab to start`, {
            font: "50px CurseCasual",
            color: "#000",
        });
        this.add
            .text(this.centerX + 60, this.centerY - 50, "Restart", {
                font: "50px CurseCasual",
                color: "#000",
            })
            .setInteractive()
            .on("pointerdown", () => {
                this.game.loop.stop();
                location.reload();
            });
        if (Object.keys(data).length == 0) {
            this.message = this.add.text(
                this.centerX - 225,
                this.centerY + 50,
                `Запущено ${GAME_SETTINGS.dronesCount} ворожих дронів`,
                {
                    font: "35px CurseCasual",
                    color: "#000",
                }
            );
        }
    }
    setEvents() {
        this.input.on("pointerdown", () => {
            this.scene.start("Game");
        });
    }

    create(data) {
        this.createBackground();
        this.createText(data);
        if (data.score !== undefined) {
            this.createStatus(data);
        }

        this.setEvents();

        if (this.message) {
            this.tweens.add({
                targets: [this.message],
                alpha: { from: 0.5, to: 1 },
                duration: 900,
                yoyo: true,
                repeat: -1,
            });
        }
    }
    createStatus(data) {
        const textTitle = data.completed ? "Level completed!" : "Game Over";
        const textScore = "Збито: " + data.score;
        const textStyle = {
            font: "30px CurseCasual",
            color: "#fff",
        };

        this.add
            .graphics()
            .fillStyle(0x000000, 0.5)
            .fillRoundedRect(
                this.centerX - 205,
                this.centerY + 50,
                400,
                100,
                10
            );

        this.add
            .text(this.centerX - 155, this.centerY + 100, textTitle, textStyle)
            .setOrigin(0, 0.5);
        this.add
            .text(this.centerX + 155, this.centerY + 100, textScore, textStyle)
            .setOrigin(1, 0.5);
    }
}
