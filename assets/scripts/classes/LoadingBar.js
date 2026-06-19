class LoadingBar {
    constructor(scene) {
        this.scene = scene;
        this.style = {
            boxColor: 0x000000,
            barColor: 0xffa500,
            width: 450,
            height: 26,
            padding: 4,
            x: config.width / 2 - 450 / 2,
            y: config.height / 2 - 26 / 2,
        };

        this.progressBox = this.scene.add.graphics();

        this.progressBar = this.scene.add.graphics();

        this.showProgressBox();
        this.setEvents();
    }
    setEvents() {
        this.scene.load.on("progress", this.showProgressBar, this);
        this.scene.load.on("fileprogress", this.onFileProgress, this);
        this.scene.load.on("complete", this.onLoadComplete, this);
    }
    onFileProgress(file) {
    }
    onLoadComplete() {
        this.progressBox.destroy();
        this.progressBar.destroy();
    }
    showProgressBar(value) {
        this.progressBar
            .clear()
            .fillStyle(this.style.barColor)
            .fillRect(
                this.style.x,
                this.style.y + this.style.padding,
                this.style.width * value,
                this.style.height - this.style.padding * 2
            );
    }
    showProgressBox() {
        this.progressBox
            .fillStyle(this.style.boxColor)
            .fillRect(
                this.style.x,
                this.style.y,
                this.style.width,
                this.style.height
            );
    }
}
