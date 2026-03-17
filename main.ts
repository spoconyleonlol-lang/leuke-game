```javascript
// Gravity Flip Arena - basis

let player = sprites.create(img`
    . . . . 2 2 2 2. . . .
    . . 2 2 2 2 2 2 2 2. .
    . 2 2 2 2 2 2 2 2 2 2.
    . 2 2 2 2 2 2 2 2 2 2.
    . . 2 2 2 2 2 2 2 2. .
    . . . 2 2 2 2 2 2. . .
`, SpriteKind.Player)

controller.moveSprite(player, 100, 0)
player.ay = 500 // zwaartekracht omlaag

scene.setBackgroundColor(1)

// vloer
let ground = sprites.create(img`
8888888888888888
    `, SpriteKind.Food)
ground.setPosition(80, 120)
ground.setFlag(SpriteFlag.Ghost, true)

// gravity status
let gravityDown = true

// knop A = gravity flip
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (gravityDown) {
        player.ay = -500
        gravityDown = false
    } else {
        player.ay = 500
        gravityDown = true
    }
})

// springen (alleen als je ongeveer op vloer/plafond zit)
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (gravityDown && player.y > 100) {
        player.vy = -200
    } else if (!gravityDown && player.y < 20) {
        player.vy = 200
    }
})

// simpele vijand
game.onUpdateInterval(1500, function () {
    let enemy = sprites.create(img`
    . . 5 5 5. .
        . 5 5 5 5 5.
        5 5 5 5 5 5 5
    . 5 5 5 5 5.
        . . 5 5 5. .
    `, SpriteKind.Enemy)

    enemy.setPosition(160, randint(20, 100))
    enemy.vx = -50
})

// botsing = game over
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function () {
    game.over(false)
})

// score loopt op
info.startCountdown(9999)
info.setScore(0)
game.onUpdateInterval(1000, function () {
    info.changeScoreBy(1)
})
```



