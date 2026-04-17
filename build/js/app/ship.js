System.register([], function(exports_1) {
    var Ship;
    return {
        setters:[],
        execute: function() {
            Ship = (function () {
                function Ship(options) {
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
                Ship.prototype.draw = function (context) {
                    var _this = this;
                    this.trailPositions.forEach(function (trail, index) {
                        context.globalAlpha = trail.alpha;
                        context.drawImage(_this.img, trail.x, trail.y);
                    });
                    context.globalAlpha = 1;
                    
                    if (this.isInvincible) {
                        context.globalAlpha = 0.5 + Math.sin(Date.now() * 0.02) * 0.3;
                    }
                    context.drawImage(this.img, this.settings.posX, this.settings.posY);
                    context.globalAlpha = 1;
                    
                    this.lasers.draw(context);
                };
                Ship.prototype.update = function () {
                    if (this.isDashing) {
                        this._updateDash();
                        this._updateTrail();
                    }
                    else {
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
                };
                Ship.prototype.dash = function (direction) {
                    if (this.dashCooldown > 0 || this.isDashing) {
                        return false;
                    }
                    
                    this.isDashing = true;
                    this.isInvincible = true;
                    this.dashDirection = direction;
                    this.dashCooldown = this.dashCooldownMax;
                    
                    return true;
                };
                Ship.prototype._updateDash = function () {
                    var distanceRemaining = this.dashDistance;
                    var moved = 0;
                    
                    while (moved < this.dashSpeed && distanceRemaining > 0) {
                        var canMove = false;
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
                };
                Ship.prototype._updateTrail = function () {
                    for (var i = this.trailPositions.length - 1; i >= 0; i--) {
                        this.trailPositions[i].alpha -= 0.05;
                        if (this.trailPositions[i].alpha <= 0) {
                            this.trailPositions.splice(i, 1);
                        }
                    }
                };
                Ship.prototype._endDash = function () {
                    var _this = this;
                    this.isDashing = false;
                    this.dashDistance = 150;
                    
                    setTimeout(function () {
                        _this.isInvincible = false;
                    }, 200);
                };
                Ship.prototype.fire = function () {
                    this.lasers.fire(this.settings.posX + 23, this.settings.posY - 5);
                };
                Ship.prototype.moveLeft = function () {
                    if (this.settings.posX > 0) {
                        this.settings.posX = this.settings.posX - this.settings.speed;
                    }
                };
                Ship.prototype.moveRight = function () {
                    if (this.settings.posX + this.settings.width < this._options.viewPort.width + 70) {
                        this.settings.posX = this.settings.posX + this.settings.speed;
                    }
                };
                Ship.prototype.moveUp = function () {
                    if (this.settings.posY > 0) {
                        this.settings.posY = this.settings.posY - this.settings.speed;
                    }
                };
                Ship.prototype.moveDown = function () {
                    if (this.settings.posY < this._options.viewPort.height - 40) {
                        this.settings.posY = this.settings.posY + this.settings.speed;
                    }
                };
                return Ship;
            })();
            exports_1("Ship", Ship);
        }
    }
});
