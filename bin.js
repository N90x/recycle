let binW = 100
let binH = 100
let binThick = 10
let bins = []

let binPresets = [
    {material: 'plastic', colour: '#80490e'},
    {material: 'metal', colour: '#81c2cd'},
    {material: 'glass', colour: '#297135'},
    {material: 'card', colour: '#3065ab'},
    {material: 'misc', colour: '#323232'},

]

function moneypls() {
    playerMoney = 99999
}

class Bin {
    constructor(x, material, col) {
        this.material = material
        this.pos = { x: x, y: height - binH / 2 }
        this.colour = col
        this.colour2 = color(col)
        this.colour2.setAlpha(100)

        this.w = binW
        this.h = binH

        this.level = 1

        this.circlePos = { x: this.pos.x, y: this.pos.y - binH, d: 20 }

        this.sides = {
            left: { x: this.pos.x - binW / 2, y: this.pos.y, w: binThick, h: binH },
            right: { x: this.pos.x + binW / 2, y: this.pos.y, w: binThick, h: binH },
        }

        this.upgradeButton = {
            x: this.pos.x, y: 15, w: 80, h: 20
        }

        this.robotButton = {
            x: this.pos.x, y: 40, w: 100, h: 20
        }

        
        this.autoCollectButton = {
            x: this.pos.x, y: 65, w: 100, h: 20
        }

        this.autocollect = false

        this.left = Bodies.rectangle(this.sides.left.x, this.sides.left.y, this.sides.left.w, this.sides.left.h, { isStatic: true })
        this.right = Bodies.rectangle(this.sides.right.x, this.sides.right.y, this.sides.right.w, this.sides.right.h, { isStatic: true })

        Composite.add(engine.world, [this.left, this.right])

        this.circlePos.y = this.left.position.y-this.h/2

        this.needsCollecting = false

        this.vertices = [
            { x: this.pos.x - binW / 2, y: this.pos.y - binH / 2 }, // TOP LEFT
            { x: this.pos.x + binW / 2, y: this.pos.y - binH / 2 }, // TOP RIGHT
            { x: this.pos.x - binW / 2, y: this.pos.y + binH / 2 }, // BOTTOM LEFT
            { x: this.pos.x + binW / 2, y: this.pos.y + binH / 2 }, // BOTTOM RIGHT
        ]
        this.bounds = Matter.Bounds.create(this.vertices)

        bins.push(this)
    }

    draw() {
        fill(this.colour2)
        noStroke()
        rect(this.pos.x, this.pos.y, this.w, this.h)
        stroke(0)
        fill(this.colour)
        textSize(16)
        text(this.material, this.pos.x, this.pos.y)
        rect(this.sides.left.x, this.sides.left.y, binThick, this.h)
        rect(this.sides.right.x, this.sides.right.y, binThick, this.h)

        rect(this.robotButton.x, this.robotButton.y, this.robotButton.w, this.robotButton.h)
        rect(this.upgradeButton.x, this.upgradeButton.y, this.upgradeButton.w, this.upgradeButton.h)
         if (!this.autocollect) {
            rect(this.autoCollectButton.x, this.autoCollectButton.y, this.autoCollectButton.w, this.autoCollectButton.h)
        }
        fill(255)
        textSize(12)
        text('Upgrade (£5)', this.upgradeButton.x, this.upgradeButton.y)
        text('Buy Robot (£100)', this.robotButton.x, this.robotButton.y)

        if (!this.autocollect) {
            text('Autocollect (£40)', this.autoCollectButton.x, this.autoCollectButton.y)
        } else {
            if (clock.m>=50 &&  !this.needsCollecting) {
                this.needsCollecting = true
            }
        }

        if (this.needsCollecting) {
            fill('#b72121')
        } else {
            if (this.autocollect) {
                fill('#b78512')
            } else {
               fill('#3ab721') 
            }
            
        }

        circle(this.circlePos.x, this.circlePos.y, this.circlePos.d)

    }

    upgrade() {
        if (playerMoney>=5) {
            this.level++
            let scl = 1+(1/this.level) // lvl 2 = 1.5, lvl 3 = 1.33, etc
            playerMoney-=5
            this.h*=scl
            Matter.Body.scale(this.left, 1, scl)
            Matter.Body.scale(this.right, 1, scl)

            this.circlePos.y = this.left.position.y-this.h/2

            this.vertices[0].y =this.left.position.y-this.h/2
            this.vertices[1].y =this.left.position.y-this.h/2

            Matter.Bounds.update(this.bounds, this.vertices)
            //Matter.Body.setPosition(this.body, this.pos.x, this.pos.y-this.h/2)
        }
    }
}

function collectBins() {
    let disposeOf = []
    for (let bin of bins) {
        if (bin.needsCollecting) {
            bin.needsCollecting = false
            for (let item of items) {
                if (Matter.Bounds.contains(bin.bounds, item.pos)) {
                    //console.log(item)
                    if (item.material == bin.material) {
                        //console.log(item)
                        playerMoney += item.value
                        disposeOf.push(item)
                    }
                }
            }
        }

    }

    for(let item of disposeOf) {
        item.del()
    }
}

function spawnBins() {
    let x = 10 + binW / 2
    for (let preset of binPresets) {
        new Bin(x, preset.material, preset.colour)
        x += binW * 1.2
    }
}
