var Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Composite = Matter.Composite;
;

let cornerGap = 200

function createBounds(thick) {
    let param = {isStatic: true}

    let top = Bodies.rectangle(width/2, -thick/2, width, thick, param)
    let bottom = Bodies.rectangle(width/2, height + thick/2, width, thick, param)

    let left = Bodies.rectangle(-thick/2, (height/2) + cornerGap, thick, height - cornerGap, param)
    let right = Bodies.rectangle(width+thick/2, height/2, thick, height, param)

    Composite.add(engine.world, [bottom,left,right])
}


function loadPhysics() {

    engine = Engine.create();

    // create runner
    var runner = Runner.create();

    // run the engine
    Runner.run(runner, engine);

    createBounds(500)
}
