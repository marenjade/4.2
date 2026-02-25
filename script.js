let rectX = 0;
const rectHeight = 75;
let rectY;
let rectWidth = 75;
let clickCount = 0;
let speed;

function setup () {
    createCanvas(500, 500);
    rectY = random(height - rectHeight);
    speed = random(1, 3);
}

function draw () {
    background('#DACF9B');
    drawShape();
    rectX += speed;
    if(rectX > width) {
        noLoop();
        text('Your score was... ' + clickCount, 100, 300);
    }
    if(rectX < width) {
        text('Click the square as many times as you can!', 50, 300);
    }
}

function mousePressed() {
    if ((mouseX >= rectX && mouseX <= rectX + rectWidth) && (mouseY >= rectY && mouseY <= rectY + rectHeight)) {
        clickCount++;
        console.log('hit', clickCount);
    }
    console.log(rectX, width);
    
}

function drawShape() {
    noStroke();
    fill('#087364');
    rect(rectX, rectY, rectWidth, rectHeight);

}