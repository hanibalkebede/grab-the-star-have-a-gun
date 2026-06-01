function keyPressed() {
    // --- Player 1: Kirby (Arrow Keys) --
	if (!gameStarted) return;
    if (keyCode == UP_ARROW) {
        var position = kirby.position;
        var direction = createVector(0, -0.4);
        Matter.Body.applyForce(kirby, position, direction);
    } else if (keyCode == LEFT_ARROW) {
        var position = kirby.position;
        var direction = createVector(-0.4, 0);
        directionbullet = DIR_LEFT; 
        kirbyDirection = DIR_LEFT; // Set tracking variable explicitly
        Matter.Body.applyForce(kirby, position, direction);
    } else if (keyCode == RIGHT_ARROW) {
        var position = kirby.position;
        var direction = createVector(0.4, 0);
        directionbullet = DIR_RIGHT;
        kirbyDirection = DIR_RIGHT; // Set tracking variable explicitly
        Matter.Body.applyForce(kirby, position, direction);
    }

    // --- Player 2: Kirb (WASD Keys) ---
    if (key == 'w' || key == 'W') {
        var position = kirb.position;
        var direction = createVector(0, -0.4);
        Matter.Body.applyForce(kirb, position, direction);
    } else if (key == 'a' || key == 'A') {
        var position = kirb.position;
        var direction = createVector(-0.4, 0);
        directionbullet = a; 
        kirbDirection = a; // Dynamically assigns the tracking variable 'kirbDirection'
        Matter.Body.applyForce(kirb, position, direction);
    } else if (key == 'd' || key == 'D') {
        var position = kirb.position;
        var direction = createVector(0.4, 0);
        directionbullet = d; 
        kirbDirection = d; // Dynamically assigns the tracking variable 'kirbDirection'
        Matter.Body.applyForce(kirb, position, direction);
    }

    // --- Shooting Logic: Spacebar ---
    if (keyCode === 32) {
        if (gameOver) return;

        // Kirby Shoots
        if (whohasgun === KIRBY && kirbyAmmo > 0) {
            kirbyAmmo--;

            let bullet = new Bullet();
            bullet.owner = KIRBY;

            // Uses kirbyDirection which is updated when using arrow keys
            let bulletVelocity = (kirbyDirection === DIR_LEFT) ? createVector(-5, 0) : createVector(5, 0);

            bullet.fire(kirby.position, bulletVelocity);
            bulletbacket.push(bullet);
        }
        // Kirb Shoots
        else if (whohasgun === KIRB && kirbAmmo > 0) {
            kirbAmmo--;

            let bullet = new Bullet();
            bullet.owner = KIRB;

            // Uses kirbDirection which is updated when pressing 'A' or 'D'
            let bulletVelocity = (kirbDirection === a) ? createVector(-5, 0) : createVector(5, 0);

            bullet.fire(kirb.position, bulletVelocity);
            bulletbacket.push(bullet);
        }
    }
}