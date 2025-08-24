function playSound(color) {
    switch (color) {
        case "green":
            var greenA = new Audio("sounds/crash.mp3");
            greenA.play();
            break;
        case "red":
            var redA = new Audio("sounds/tom-1.mp3");
            redA.play();
            break;
        case "yellow":
            var yellowA = new Audio("sounds/snare.mp3");
            yellowA.play();
            break;
        case "blue":
            var blueA = new Audio("sounds/tom-4.mp3");
            blueA.play();
            break;
        case "purple":
            var purpleA = new Audio("sounds/tom-2.mp3");
            purpleA.play();
            break;
        case "pink":
            var pinkA = new Audio("sounds/tom-3.mp3");
            pinkA.play();
            break;
        default:
            break;
    }
}

var max = 4;
var level = 0;
var gamePattern = [];
var userClickPattern = [];
var colArr = ["green","yellow","purple","pink","red","blue"];
function nextSequence() {
    if(level==5) {
        $("#red").removeClass("special");
        max = 5;
    }
    if(level==10) {
        $("#blue").removeClass("special");
        max = 6;
    }
    if(level===15) {
        $("h1").text("You Win! Press Any Key To Play Again");
        level = 0;
        userClickPattern = [];
        gamePattern = [];
        return;
    }
    var randomNo = Math.floor(Math.random()*max);
    var randomColor = colArr[randomNo];
    gamePattern.push(randomColor);
    $("#" + randomColor).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomColor);
    level++;
    $("h1").text("Level "+level);
}

function isWrong() {
    $("h1").text("Game Over, Press Any Key to Restart");
            var wrong = new Audio("sounds/wrong.mp3");
            wrong.play();
            $("body").addClass("game-over");
            setTimeout(function() {       
                $("body").removeClass("game-over");     
            }, 200);
            level = 0;
            userClickPattern = [];
            gamePattern = [];
            max=0;
            $("#red").addClass("special");
            $("#blue").addClass("special");
}
function checkMistake() {
    for (let index = 0; index < userClickPattern.length; index++) {
        if(gamePattern[index]!=userClickPattern[index]) {
            isWrong();
        }
    }
}

function nextLevel(){
    if(gamePattern[gamePattern.length-1]===userClickPattern[userClickPattern.length-1]) {
        userClickPattern = [];
        nextSequence();
    }
    else{
        isWrong();
    }
}

$(".btn").click(function() {
    var buttonClicked = $(this).attr("id");
    userClickPattern.push(buttonClicked);
    $("#" + buttonClicked).addClass("pressed");
    setTimeout(function() {       
        $("#" + buttonClicked).removeClass("pressed");     
    }, 100);
    playSound(buttonClicked);
    if(gamePattern.length===userClickPattern.length) {
        setTimeout(function() {
            nextLevel();
        }, 500);
    }
    else{
        checkMistake();
    }
})

$(document).keypress(function () {
    level = 0;
    $("h1").text("Level 0");
    nextSequence();
})
