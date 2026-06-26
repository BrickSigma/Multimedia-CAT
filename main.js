const videoController = document.getElementById("video-controller")
var isHidden = false

function hide_video() {
    videoController.style.display = isHidden ? "block" : "none";
    isHidden = !isHidden
}

const isVideoPlaying = video => !!(video.currentTime > 0 && !video.paused && !video.ended && video.readyState > 2);

function play_video() {
    if (!isVideoPlaying(videoController)) {
        videoController.currentTime = 0
        videoController.play()
    }
}