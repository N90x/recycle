let robots = []

let robotSpeed = 5
let robotThresh = 5

class Robot {
    constructor(material) {
        this.pos = { x: width - 300, y: 100+getRandomInt(200) }
        for (let bin of bins) {
            if (bin.material == material) {
                this.bin = bin
                this.colour = bin.colour
            }
        }
        this.d = 30
        this.material = material
        this.target = undefined
        this.held = undefined
        robots.push(this)

        this.scan()
    }


    getMoveVec(targetPos) {
        //return Matter.Vector.mult(Matter.Vector.normalise(Matter.Vector.sub(targetPos, this.pos)), robotSpeed)
        //return Matter.Vector.normalise(Matter.Vector.sub(targetPos, this.pos))
        return Matter.Vector.div(Matter.Vector.sub(targetPos, this.pos), 20)

    }

    draw() {
        fill(this.colour)
        circle(this.pos.x, this.pos.y, this.d)


        if (this.target) {
            // has target
            let vec = this.getMoveVec(this.target.pos)
            let d = (Math.abs(this.pos.x - this.target.pos.x))
            //console.log(d)
            if (d < robotThresh) {
                this.held = this.target
                //console.log('got thing')
                this.target = undefined
            } else {
                this.pos.x += vec.x
            }
        }

        if (this.held) {
            // Hold item
            let vec = Matter.Vector.sub(this.pos, this.held.pos)
            vec = Matter.Vector.div(vec, 10)
            Matter.Body.setVelocity(this.held.body, vec)

            let toBin = this.getMoveVec(this.bin.circlePos)
            let d = (Math.abs(this.pos.x - this.bin.pos.x))
            //console.log(d)
            if (d < robotThresh) {
                this.held = undefined
                //console.log('dropped thing')
                this.scan()
            } else {
                this.pos.x += toBin.x
            }
        }

    }

    scan() {
        //console.log('scanning')
        this.held = undefined
        this.target = undefined
        for (let item of items) {
            let distFromBin = Math.abs(item.pos.x - this.bin.pos.x)
            if (item != dragItem && item.material == this.material && distFromBin > binW/2) {
                this.target = item
            }
        }
    }
}
