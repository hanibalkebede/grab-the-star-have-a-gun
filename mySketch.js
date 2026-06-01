let kirbyAmmo = 0;
let kirbAmmo = 0;

// health variables (10 hits to die)
let kirbyHP = 10; 
let kirbHealth = 10;  

let gameOver = false;
let gameStarted = false; 

// button variables
let startBtn;         
let remtchBtn; 
let winnerText = "";

// matter.js setup things
var Engine = Matter.Engine,
	Render = Matter.Render,
	Runner = Matter.Runner,
	Bodies = Matter.Bodies,
	Body = Matter.Body,
	Composite = Matter.Composite,
	Constraint = Matter.Constraint,
	Mouse = Matter.Mouse,
	MouseConstraint = Matter.MouseConstraint,
	Vector = Matter.Vector,
	Events = Matter.Events

let kirby, kirb, boxA, boxb, boxc, boxd, boxe, boxf, boxx, boxy, boxh, star;
let runner, engine, render;
let playerBullet, botBullet
let bullet
const DIR_RIGHT = 0
const DIR_LEFT = 1
const d = 0
const a = 1
let directionbullet = DIR_RIGHT
const KIRBY = 1
const KIRB = 2
const NOBODY = 0
let whohasgun = NOBODY
let kirbyDirection;
let kirbDirection;
let bulletbacket = []

function setup() {
	engine = Engine.create();
	
	// physics engine screen setup
	render = Render.create({
		element: document.body,
		engine: engine,
		options: {
			width: windowWidth,
			height: windowHeight,
			wireframes: false, 
			background: 'stick.jpg',
		}
	});
	Render.run(render);

	// p5 canvas for drawing text and titles on top
	let canvas = createCanvas(windowWidth, windowHeight);
	canvas.position(0, 0);
	canvas.style('pointer-events', 'none'); 

	// START BUTTON SETUP
	startBtn = createButton('START GAME');
	startBtn.position(windowWidth / 2 - 100, windowHeight / 2 - 30);
	startBtn.size(200, 60);
	startBtn.style('font-size', '20px');
	startBtn.style('background-color', 'red');
	startBtn.style('color', 'white');
	startBtn.style('pointer-events', 'auto'); 
	startBtn.mousePressed(pressStart);

	// REMATCH BUTTON SETUP
	remtchBtn = createButton('REMATCH');
	remtchBtn.position(windowWidth / 2 - 100, windowHeight / 2 + 80);
	remtchBtn.size(200, 60);
	remtchBtn.style('font-size', '20px');
	remtchBtn.style('background-color', 'green');
	remtchBtn.style('color', 'white');
	remtchBtn.style('pointer-events', 'auto');
	remtchBtn.hide(); // hide until game over
	remtchBtn.mousePressed(pressRematch);

	// platforms and walls layout setup
	boxA = Bodies.rectangle(150, 500, 250, 20, { isStatic: true, render: { fillStyle: 'orange' } });
	boxb = Bodies.rectangle(1750, 500, 250, 20, { isStatic: true, render: { fillStyle: 'orange' } });
	boxx = Bodies.rectangle(10, 10, 50, 2500, { isStatic: true, render: { fillStyle: 'black' } });
	boxy = Bodies.rectangle(1900, 500, 50, 2500, { isStatic: true, render: { fillStyle: 'black' } });
	boxh = Bodies.rectangle(100, 10, 5000, 20, { isStatic: true, render: { fillStyle: 'black' } });
	boxc = Bodies.rectangle(1000, 10, 250, 20, { isStatic: true, render: { fillStyle: 'orange' } });
	boxd = Bodies.rectangle(150, 250, 250, 20, { isStatic: true, render: { fillStyle: 'orange' } });
	boxe = Bodies.rectangle(1000, 250, 250, 20, { isStatic: true, render: { fillStyle: 'orange' } });
	boxf = Bodies.rectangle(1000, 700, 250, 20, { isStatic: true, render: { fillStyle: 'orange' } });
	
	// players spawning
	kirby = Bodies.circle(300, windowHeight - 150, 100, {
		friction: 0.5,
		restitution: 0.5,
		render: {
			sprite: { texture: "Runner.png", xScale: 0.1, yScale: 0.1 }
		}
	});

	kirb = Bodies.circle(windowWidth - 300, windowHeight - 150, 100, {
		friction: 0.5,
		restitution: 0.5,
		render: {
			sprite: { texture: "Runner.png", xScale: 0.1, yScale: 0.1 }
		}
	});
	
	star = Bodies.circle(windowWidth / 2, 500, 50, {
		isStatic: true,
		render: {
			sprite: { texture: "star2.png" }
		}
	});
	var ground = Bodies.rectangle(windowWidth / 2, windowHeight - 30, windowWidth * 2, 60, {
		isStatic: true,
		friction: 0.05
	});

	Composite.add(engine.world, [kirby, kirb, ground, boxA, boxb, boxc, boxd, boxe, boxf, boxx, boxy, boxh, star]);
	runner = Runner.create();
}

// starts the game when clicking button
function pressStart() {
	gameStarted = true;
	startBtn.hide(); 
	Runner.run(runner, engine); 
}

// resets everything for a rematch
function pressRematch() {
	// reset numbers
	kirbyHP = 10;
	kirbHealth = 10;
	kirbyAmmo = 0;
	kirbAmmo = 0;
	whohasgun = NOBODY;
	gameOver = false;
	winnerText = "";
	remtchBtn.hide(); 

	// remove old bullets so they don't hit people after restart
	for (let i = 0; i < bulletbacket.length; i++) {
		if (bulletbacket[i].body) {
			Composite.remove(engine.world, bulletbacket[i].body);
		}
	}
	bulletbacket = []; // clear array

	// put stuff back in world if they were deleted
	if (Composite.allBodies(engine.world).includes(kirby) == false) {
		Composite.add(engine.world, kirby);
	}
	if (Composite.allBodies(engine.world).includes(kirb) == false) {
		Composite.add(engine.world, kirb);
	}
	if (Composite.allBodies(engine.world).includes(star) == false) {
		Composite.add(engine.world, star);
	}

	// move players back to starting spots and stop them moving
	Body.setPosition(kirby, { x: 300, y: windowHeight - 150 });
	Body.setVelocity(kirby, { x: 0, y: 0 });
	kirby.render.sprite.texture = "Runner.png";

	Body.setPosition(kirb, { x: windowWidth - 300, y: windowHeight - 150 });
	Body.setVelocity(kirb, { x: 0, y: 0 });
	kirb.render.sprite.texture = "Runner.png";

	Body.setPosition(star, { x: windowWidth / 2, y: 500 });
}

function giveGunTo(player) {
	kirby.render.sprite.texture = "Runner.png";
	kirb.render.sprite.texture = "Runner.png";

	if (player === KIRBY) {
		whohasgun = KIRBY;
		kirbyAmmo = 10; 
		kirby.render.sprite.texture = "Runner gun.png";
	}
	else if (player === KIRB) {
		whohasgun = KIRB;
		kirbAmmo = 10; 
		kirb.render.sprite.texture = "Runner gun.png";
	}
}

// code to check if bullet hits a player
function checkBulletCollisions() {
	if (gameOver == true || gameStarted == false) {
		return;
	}

	// loop backwards through bullet array
	for (let i = bulletbacket.length - 1; i >= 0; i--) {
		let currentBullet = bulletbacket[i];
		let bulletBody;
		
		if (currentBullet.body) {
			bulletBody = currentBullet.body;
		} else {
			bulletBody = currentBullet;
		}

		if (!bulletBody) {
			continue;
		}

		// check if Kirb's bullet hits Kirby
		if (currentBullet.owner === KIRB && whohasgun !== KIRBY) {
			let checkHitKirby = Matter.Collision.collides(bulletBody, kirby);
			if (checkHitKirby) {
				kirbyHP = kirbyHP - 1; // lose 1 health
				
				if (currentBullet.body) {
					Composite.remove(engine.world, currentBullet.body);
				}
				bulletbacket.splice(i, 1); // delete from array

				if (kirbyHP <= 0) {
					gameOver = true;
					winnerText = "KIRB WINS!";
					Composite.remove(engine.world, kirby);
					remtchBtn.show(); // show retry button
				}
				break;
			}
		}

		// check if Kirby's bullet hits Kirb
		if (currentBullet.owner === KIRBY && whohasgun !== KIRB) {
			let checkHitKirb = Matter.Collision.collides(bulletBody, kirb);
			if (checkHitKirb) {
				kirbHealth = kirbHealth - 1; // lose 1 health
				
				if (currentBullet.body) {
					Composite.remove(engine.world, currentBullet.body);
				}
				bulletbacket.splice(i, 1); // delete from array

				if (kirbHealth <= 0) {
					gameOver = true;
					winnerText = "KIRBY WINS!";
					Composite.remove(engine.world, kirb);
					remtchBtn.show(); // show retry button
				}
				break;
			}
		}
	}
}

function draw() {
	clear(); // refresh text layer

	// TITLE SCREEN BEFORE STARTING
	if (gameStarted == false) {
		background('rgba(0, 0, 0, 0.6)'); // dim the background
		
		fill(255);
		stroke(0);
		strokeWeight(6);
		
		// Game Title
		textAlign(CENTER, CENTER);
		textSize(50);
		text("KIRBY SHOWDOWN", width / 2, height / 2 - 120);
		
		// HOW TO PLAY INSTRUCTIONS (Below the start button)
		strokeWeight(4);
		textSize(22);
		fill(255, 204, 0); // Yellow highlight for objective
		text("OBJECTIVE: Touch the Center Star to get a gun and reduce opponent to 0 HP!", width / 2, height / 2 + 80);
		
		fill(255);
		textSize(18);
		// Kirby Controls
		textAlign(RIGHT, TOP);
		text("KIRBY (Player 1):\n[W] Jump\n[A] Move Left\n[D] Move Right\n[S] Shoot Gun", width / 2 - 80, height / 2 + 130);
		
		// Kirb Controls
		textAlign(LEFT, TOP);
		text("KIRB (Player 2):\n[▲] Jump\n[◀] Move Left\n[▶] Move Right\n[▼] Shoot Gun", width / 2 + 80, height / 2 + 130);
		return;
	}

	// running game screen
	if (gameStarted == true && gameOver == false) {
		checkBulletCollisions();

		if (Composite.allBodies(engine.world).includes(star)) {
			var collisionKirby = Matter.Collision.collides(kirby, star);
			if (collisionKirby) {
				giveGunTo(KIRBY);
				Composite.remove(engine.world, star);
				setTimeout(respawnStar, 5000);
			}

			var collisionKirb = Matter.Collision.collides(kirb, star);
			if (collisionKirb) {
				giveGunTo(KIRB);
				Composite.remove(engine.world, star);
				setTimeout(respawnStar, 5000);
			}
		}

		// DRAW HUD / INTERFACE TEXT AT TOP
		fill(255);
		stroke(0);
		strokeWeight(4);
		textSize(24);
		
		textAlign(LEFT, TOP);
		text("Kirby HP: " + kirbyHP + "/10  | Ammo: " + kirbyAmmo, 30, 30);
		
		textAlign(RIGHT, TOP);
		text("Kirb HP: " + kirbHealth + "/10  | Ammo: " + kirbAmmo, width - 30, 30);
		return; 
	}

	// GAME OVER SCREEN
	if (gameOver == true) {
		background('rgba(0, 0, 0, 0.7)'); // darker dim overlay
		
		fill(255, 204, 0); // gold text
		stroke(0);
		strokeWeight(6);
		
		textAlign(CENTER, CENTER);
		textSize(60);
		text(winnerText, width / 2, height / 2 - 30);
		return;
	}
}
function respawnStar() {
	if (gameOver == false && gameStarted == true) {
		Composite.add(engine.world, star);
	}
}