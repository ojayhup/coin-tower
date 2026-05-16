scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    game.gameOver(true)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    myjumper.vy = -200
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    sprites.destroy(otherSprite)
})
let myCoin: Sprite = null
let myjumper: Sprite = null
tiles.setCurrentTilemap(tilemap`level1`)
scene.setBackgroundColor(4)
myjumper = sprites.create(img`
    . . . . . . f f f f . . . . . . 
    . . . . f f f 2 2 f f f . . . . 
    . . . f f f 2 2 2 2 f f f . . . 
    . . f f f e e e e e e f f f . . 
    . . f f e 2 2 2 2 2 2 e e f . . 
    . . f e 2 f f f f f f 2 e f . . 
    . . f f f f e e e e f f f f . . 
    . f f e f b f 4 4 f b f e f f . 
    . f e e 4 1 f d d f 1 4 e e f . 
    . . f e e d d d d d d e e f . . 
    . . . f e e 4 4 4 4 e e f . . . 
    . . e 4 f 2 2 2 2 2 2 f 4 e . . 
    . . 4 d f 2 2 2 2 2 2 f d 4 . . 
    . . 4 4 f 4 4 5 5 4 4 f 4 4 . . 
    . . . . . f f f f f f . . . . . 
    . . . . . f f . . f f . . . . . 
    `, SpriteKind.Player)
tiles.placeOnTile(myjumper, tiles.getTileLocation(27, 99))
scene.cameraFollowSprite(myjumper)
controller.moveSprite(myjumper, 100, 0)
myjumper.ay = 500
for (let value of tiles.getTilesByType(assets.tile`myTile2`)) {
    myCoin = sprites.create(img`
        . . . . . 5 5 5 5 . . . . . . . 
        . . 5 5 5 4 4 4 4 5 . . . . . . 
        . 5 4 4 4 4 4 4 4 4 5 . . . . . 
        5 4 4 4 4 4 4 4 4 4 4 5 . . . . 
        5 4 4 4 4 4 5 5 4 4 4 4 5 . . . 
        5 4 4 4 4 4 5 5 4 4 4 4 5 . . . 
        5 4 4 4 4 4 5 5 4 4 4 4 5 . . . 
        5 4 4 4 4 4 5 5 4 4 4 4 5 . . . 
        5 4 4 4 4 4 5 5 4 4 4 4 5 . . . 
        5 4 4 4 4 4 5 5 4 4 4 4 5 . . . 
        5 4 4 4 4 4 4 4 4 4 4 4 5 . . . 
        5 4 4 4 4 4 4 4 4 4 4 4 5 . . . 
        5 4 4 4 4 4 4 4 4 4 4 5 . . . . 
        . 5 4 4 4 4 4 4 4 4 5 . . . . . 
        . . 5 4 4 4 4 4 4 5 . . . . . . 
        . . . 5 5 5 5 5 5 . . . . . . . 
        `, SpriteKind.Food)
    tiles.placeOnTile(myCoin, value)
    tiles.setTileAt(value, assets.tile`transparency16`)
}
