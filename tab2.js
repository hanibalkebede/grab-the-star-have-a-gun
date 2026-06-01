class Bullet{
	constructor(force = 0.1, mass = 1, radius = 10, colour = 'blue' ){
		this.radius = radius
		this.fireTime = 0
		this.force = force
		this.mass = mass
	}
		
	fire(position, direction){
		this.direction = direction
		this.body = Bodies.circle(position.x, position.y, this.radius,{ render: {
         fillStyle: this.colour,
         strokeStyle: 'black',
         lineWidth: 1
    }})
		Body.setMass(this.body, this.mass);
		
			// set the bullet position
			 Composite.add(engine.world, [this.body]);
		
			// set the force in the direction
			this.direction.setMag(this.force)
		
			// apply the force to the bullet
			 Body.applyForce(this.body, this.body.position, this.direction)			
			this.fireTime = millis()
		}
		
		update() {
			var now = millis()
			if (this.fireTime > 0 && now - this.fireTime > 5000) {
				Composite.remove(engine.world, this.body)
			}
		}		

		remove() {
			Composite.remove(engine.world, this.body)
		}
	
}


