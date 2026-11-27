let playerMoney = 5;

function drawHUD() {
    let minD = ("00" + clock.m).slice(-2)
    let hrD = ("00" + clock.h).slice(-2)
    //console.log(clock.m)
    if (pauseTime) {
        fill('#ca7a26')
    } else {
        fill('#504e4e')
    }
    textSize(32)
    text(`${hrD}:${minD}\n£${playerMoney.toFixed(2)}`, width-80, 50)
}
