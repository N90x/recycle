let itemPresets = [
    { name: 'bottle', material: 'plastic' , value: 0.23},
    { name: 'box', material: 'card' , value: 1.3},
    { name: 'can', material: 'metal' , value: 0.25},
    { name: 'can2', material: 'metal' , value: 0.25},
    { name: 'can3', material: 'metal' , value: 0.25},
    { name: 'glassbottle', material: 'glass' , value: 1.4},
    { name: 'glassbottle2', material: 'glass' , value: 1.3},
    { name: 'jar', material: 'glass' , value: 2.7},
    { name: 'jug', material: 'plastic' , value: 0.75},
    { name: 'jug2', material: 'plastic' , value: 0.75},
    { name: 'mug', material: 'misc' , value: 0.8},
    { name: 'newspaper', material: 'card' , value: 0.8},
    { name: 'paperbag', material: 'card' , value: 0.7},
    { name: 'papercup', material: 'misc' , value: 0.35},
    { name: 'pizzabox', material: 'card' , value: 1.2},
    { name: 'spraycan', material: 'metal' , value: 2.4},

]

let itemSpawnPos;

let itemImgs = []

let items = []

let bgImg;

async function loadItems() {
    bgImg = await loadImage('recycle/bg.jpg')
    for (let preset of itemPresets) {
        itemImgs[preset.name] = await loadImage(`recycle/${preset.name}.png`)
    }
}

function setupItems() {
    itemSpawnPos = {x: -50, y: cornerGap/2}
}


let lastLoadMs = 0
let spawnInterval = 3000

function generateItems() {
    if (items.length == 0) {
        spawnLoad()
    } else {
        if (millis() - lastLoadMs > spawnInterval) {
            spawnLoad()
        }
    }
}

let loadMin = 2
let loadMax = 8

let minInterval = 8000
let maxInterval = 20000

function spawnLoad() {
    let n = loadMin + getRandomInt(loadMax-loadMin)
    for (let i=0;i<n;i++) {
       let preset = itemPresets[getRandomInt(itemPresets.length)]
        new Item(preset.name, preset.material, preset.value) 
    }
    for (let robot of robots) {
        if (!robot.held && !robot.target) {
            robot.scan()
        }
    }
    
    lastLoadMs = millis()
    spawnInterval = minInterval + getRandomInt(maxInterval-minInterval)
}

class Item {
    constructor(name, material, value) {
        this.value = value
        this.name = name
        this.material = material
        this.img = itemImgs[this.name]

        this.pos = itemSpawnPos
        this.w = this.img.width
        this.h = this.img.height

        this.body = Matter.Bodies.rectangle(this.pos.x, this.pos.y, this.w, this.h)
        Composite.add(engine.world, this.body)

        let vscl = 18
        let vx = vscl + getRandomInt(5)
        let vy = 0-getRandomInt(vscl/2)
        Matter.Body.setVelocity(this.body, {x:vx, y:vy})
        items.push(this)
    }

    draw() {
        this.pos = this.body.position
        push()
        translate(this.pos.x, this.pos.y)
        rotate(this.body.angle)
        image(this.img, 0, 0)
        //rect(0, 0, this.w, this.h)
        pop()

        if (this.pos.y>height*3) {
            console.log('deleting item that fell out of world')
            this.del()
        }

    }

    del() {
        Composite.remove(engine.world, this.body)
        items.splice(items.indexOf(this), 1)
    }

}

let mouseControl = true
let dragItem;

function mousePressed() {
    if (mouseControl) {
        for (let item of items) {
            //console.log(item.pos.x, item.pos.y, mouseX, mouseY)
            if (mouseInBoundsCentre(item.pos.x, item.pos.y, item.w * 2, item.h * 2)) {
                dragItem = item
                //dragItem.body.isStatic = true
                //console.log(dragItem)
            }
        }
    }

    for (let bin of bins) {
        if (mouseInBoundsCircle(bin.circlePos.x, bin.circlePos.y, bin.circlePos.d / 2)) {
            bin.needsCollecting = !bin.needsCollecting
            //bin.upgrade()
        } else {
            if (mouseInBoundsCentre(bin.upgradeButton.x, bin.upgradeButton.y, bin.upgradeButton.w, bin.upgradeButton.h)) {
                bin.upgrade()
            }
            if (mouseInBoundsCentre(bin.robotButton.x, bin.robotButton.y, bin.robotButton.w, bin.robotButton.h)) {
                if (playerMoney>=100) {
                    playerMoney-=100
                    new Robot(bin.material)
                }
                
            }
            if (mouseInBoundsCentre(bin.autoCollectButton.x, bin.autoCollectButton.y, bin.autoCollectButton.w, bin.autoCollectButton.h)) {
                if (playerMoney >= 40 && !bin.autocollect) {
                    playerMoney -= 40
                    bin.autocollect = true
                }
                
            }
        }
    }


}

function mouseReleased() {
    if (mouseControl) {
        if (dragItem) {
            //dragItem.body.isStatic = false
            dragItem = undefined
        }
    }



}


function doDragging() {
    if (mouseControl) {
        if (dragItem) {

            let vec = { x: mouseX - dragItem.pos.x, y: mouseY - dragItem.pos.y }
            vec = Matter.Vector.div(vec, 5)
            Matter.Body.setVelocity(dragItem.body, vec)

        }
    }
}

