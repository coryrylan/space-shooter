System.register(['app/engine/collision-detection'], function(exports_1) {
    var collision_detection_1;
    var Game, Controls;
    return {
        setters:[
            function (_collision_detection_1) {
                collision_detection_1 = _collision_detection_1;
                exports_1("CollisionDetection", collision_detection_1.CollisionDetection);
            }],
        execute: function() {
            Game = (function () {
                function Game(options) {
                    this._update = options.update;
                    this._draw = options.draw;
                    this._init = options.init;
                }
                Game.prototype.update = function () {
                    this._update();
                };
                Game.prototype.draw = function () {
                    this._draw();
                };
                Game.prototype.start = function () {
                    var _this = this;
                    this._init();
                    var gameLoop = function () {
                        _this._update();
                        _this._draw();
                        requestAnimationFrame(gameLoop);
                    };
                    requestAnimationFrame(gameLoop);
                };
                return Game;
            })();
            exports_1("Game", Game);
            Controls = (function () {
                function Controls() {
                    var _this = this;
                    this.eventActions = {
                        left: null,
                        right: null,
                        up: null,
                        down: null
                    };
                    this.keyAction = {
                        space: null,
                        pause: null,
                        enter: null,
                        dash: null
                    };
                    this.keyState = {};
                    this.lastDirection = 'right';
                    this._shiftPressed = false;
                    this._init();
                    var controlsLoop = function () {
                        _this._loop();
                        requestAnimationFrame(controlsLoop);
                    };
                    requestAnimationFrame(controlsLoop);
                }
                Controls.prototype._init = function () {
                    var _this = this;
                    window.addEventListener('keydown', function (e) {
                        var keyCode = e.keyCode || e.which;
                        _this.keyState[keyCode] = true;
                        
                        // Shift key (keyCode 16)
                        if (keyCode === 16 && !_this._shiftPressed) {
                            _this._shiftPressed = true;
                            if (_this.keyAction.dash) {
                                _this.keyAction.dash(_this.lastDirection);
                            }
                        }
                        
                        // Enter key
                        if (keyCode === 13) {
                            if (_this.keyAction.enter) {
                                _this.keyAction.enter();
                            }
                        }
                        
                        // (p) Pause
                        if (keyCode === 80) {
                            if (_this.keyAction.pause) {
                                _this.keyAction.pause();
                            }
                        }
                        
                        // Space bar
                        if (keyCode === 32) {
                            if (_this.keyAction.space) {
                                _this.keyAction.space();
                            }
                        }
                    }, true);

                    window.addEventListener('keyup', function (e) {
                        var keyCode = e.keyCode || e.which;
                        _this.keyState[keyCode] = false;
                        
                        if (keyCode === 16) {
                            _this._shiftPressed = false;
                        }
                    }, true);
                };
                Controls.prototype.on = function (event, func) {
                    switch (event) {
                        case 'left':
                            this.eventActions.left = func;
                            break;
                        case 'right':
                            this.eventActions.right = func;
                            break;
                        case 'up':
                            this.eventActions.up = func;
                            break;
                        case 'down':
                            this.eventActions.down = func;
                            break;
                        case 'space':
                            this.eventActions.down = func;
                            break;
                        case 'pause':
                            this.eventActions.down = func;
                            break;
                        default:
                            console.log('unknown control event fired');
                    }
                };
                Controls.prototype.onKey = function (event, func) {
                    switch (event) {
                        case 'space':
                            this.keyAction.space = func;
                            break;
                        case 'pause':
                            this.keyAction.pause = func;
                            break;
                        case 'enter':
                            this.keyAction.enter = func;
                            break;
                        case 'dash':
                            this.keyAction.dash = func;
                            break;
                        default:
                            console.log('unknown control event fired');
                    }
                };
                Controls.prototype._loop = function () {
                    // (Up Arrow)
                    if (this.keyState[38] || this.keyState[87]) {
                        this.eventActions.up();
                        this.lastDirection = 'up';
                    }
                    // (Left Arrow)
                    if (this.keyState[37] || this.keyState[65]) {
                        this.eventActions.left();
                        this.lastDirection = 'left';
                    }
                    // (Right Arrow)
                    if (this.keyState[39] || this.keyState[68]) {
                        this.eventActions.right();
                        this.lastDirection = 'right';
                    }
                    // (Down Arrow)
                    if (this.keyState[40] || this.keyState[83]) {
                        this.eventActions.down();
                        this.lastDirection = 'down';
                    }
                };
                return Controls;
            })();
            exports_1("Controls", Controls);
        }
    }
});
