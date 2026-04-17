import {LaserCollection} from 'app/laser-collection';
import {ViewPort, GameObject} from 'app/engine/interfaces';

export class Ship implements GameObject {
    lasers: LaserCollection;
    settings: any;
    img: HTMLImageElement;
    options: {
        viewPort: ViewPort,
        lasers: LaserCollection
    };
    
    private _options: {
        viewPort: ViewPort,
        lasers: LaserCollection
    };
    
    isDashing: boolean;
    isInvincible: boolean;
    dashCooldown: number;
    dashCooldownMax: number;
    dashDistance: number;
    dashSpeed: number;
    dashDirection: string;
    trailPositions: Array<{x: number, y: number, alpha: number}>;
    
    constructor(options) {
        this.lasers = options.lasers;
        this._options = options;

        this.settings = {
            color: 'rgba(0, 0, 0, 1)',
            posX: 25,
            posY: 350,
            height: 25,
            width: 25,
            speed: 4
        };

        this.img = new Image();
        this.img.src = 'assets/images/spaceship.png';
        
        this.isDashing = false;
        this.isInvincible = false;
        this.dashCooldown = 0;
        this.dashCooldownMax = 5000;
        this.dashDistance = 150;
        this.dashSpeed = 20;
        this.dashDirection = 'right';
        this.trailPositions = [];
    }

    draw(context) {
        this.trailPositions.forEach((trail, index) => {
            context.globalAlpha = trail.alpha;
            context.drawImage(this.img, trail.x, trail.y);
        });
        context.globalAlpha = 1;
        
        if (this.isInvincible) {
            context.globalAlpha = 0.5 + Math.sin(Date.now() * 0.02) * 0.3;
        }
        context.drawImage(this.img, this.settings.posX, this.settings.posY);
        context.globalAlpha = 1;
        
        this.lasers.draw(context);
    }

    update() {
        if (this.isDashing) {
            this._updateDash();
            this._updateTrail();
        } else {
            if (this.trailPositions.length > 0) {
                this._updateTrail();
            }
        }
        
        if (this.dashCooldown > 0) {
            this.dashCooldown -= 16.67;
            if (this.dashCooldown < 0) {
                this.dashCooldown = 0;
            }
        }
        
        this.lasers.update();
    }
    
    dash(direction: string) {
        if (this.dashCooldown > 0 || this.isDashing) {
            return false;
        }
        
        this.isDashing = true;
        this.isInvincible = true;
        this.dashDirection = direction;
        this.dashCooldown = this.dashCooldownMax;
        
        return true;
    }
    
    private _updateDash() {
        let distanceRemaining = this.dashDistance;
        let moved = 0;
        
        while (moved < this.dashSpeed && distanceRemaining > 0) {
            let canMove = false;
            switch (this.dashDirection) {
                case 'left':
                    if (this.settings.posX > 0) {
                        this.settings.posX -= 1;
                        canMove = true;
                    }
                    break;
                case 'right':
                    if (this.settings.posX + this.settings.width < this._options.viewPort.width + 70) {
                        this.settings.posX += 1;
                        canMove = true;
                    }
                    break;
                case 'up':
                    if (this.settings.posY > 0) {
                        this.settings.posY -= 1;
                        canMove = true;
                    }
                    break;
                case 'down':
                    if (this.settings.posY < this._options.viewPort.height - 40) {
                        this.settings.posY += 1;
                        canMove = true;
                    }
                    break;
            }
            
            if (!canMove) {
                break;
            }
            
            moved++;
            distanceRemaining--;
            
            if (Math.random() < 0.3) {
                this.trailPositions.push({
                    x: this.settings.posX,
                    y: this.settings.posY,
                    alpha: 0.6
                });
            }
        }
        
        this.dashDistance -= moved;
        
        if (this.dashDistance <= 0) {
            this._endDash();
        }
    }
    
    private _updateTrail() {
        for (let i = this.trailPositions.length - 1; i >= 0; i--) {
            this.trailPositions[i].alpha -= 0.05;
            if (this.trailPositions[i].alpha <= 0) {
                this.trailPositions.splice(i, 1);
            }
        }
    }
    
    private _endDash() {
        this.isDashing = false;
        this.dashDistance = 150;
        
        setTimeout(() => {
            this.isInvincible = false;
        }, 200);
    }

    fire() {
        this.lasers.fire(this.settings.posX + 23, this.settings.posY - 5);
    }

    moveLeft() {
        if (this.settings.posX > 0) {
            this.settings.posX = this.settings.posX - this.settings.speed;
        }
    }

    moveRight() {
        if (this.settings.posX + this.settings.width < this._options.viewPort.width + 70) {
            this.settings.posX = this.settings.posX + this.settings.speed;
        }
    }

    moveUp() {
        if (this.settings.posY > 0) {
            this.settings.posY = this.settings.posY - this.settings.speed;
        }
    }

    moveDown() {
        if (this.settings.posY < this._options.viewPort.height - 40) {
            this.settings.posY = this.settings.posY + this.settings.speed;
        }
    }
}
