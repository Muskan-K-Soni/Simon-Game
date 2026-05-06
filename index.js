var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];

var level = 0;
var highScore = 0;
var gameStarted = false;

$("#start-btn").click(function () {
    if (!gameStarted) {
        $("#start-btn").text("Playing...");
        $("#level-title").text("Simon Memory Game");
        nextSequence();
        gameStarted = true;
    }
});


$(".btn").click(function(){
    if (gameStarted) {
        var userChosenColour = $(this).attr("id");

        userClickedPattern.push(userChosenColour);
        checkAnswer(userClickedPattern.length - 1);

        playSound(userChosenColour);
        animatePress(userChosenColour);
    }
});

function checkAnswer(currentLevel){
    if(gamePattern[currentLevel] === userClickedPattern[currentLevel]){

        if(userClickedPattern.length === gamePattern.length){
            setTimeout(function(){
                nextSequence();
            }, 1000);
        }
    }else{
        playSound("wrong");
        
        $("body").addClass("game-over");
        setTimeout(function(){
            $("body").removeClass("game-over");
        }, 200);

        $("#level-title").text("Game Over!");
        $("#start-btn").text("Restart Game");

        startOver();
    }
}



function nextSequence() {
    userClickedPattern = [];
    level++;
    $("#level-display").text("Level: " + level);

    if (level > highScore) {
        highScore = level;
        $("#high-score").text("High Score: " + highScore);
    }

    var randomNumber = Math.floor(Math.random() * 4);

    var randomChosenColour = buttonColours[randomNumber];

    gamePattern.push(randomChosenColour);

    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);

    playSound(randomChosenColour);
    animatePress(randomChosenColour);

}

function startOver(){
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
    gameStarted = false;
    $("#level-display").text("Level: 0");
   
}



function playSound(name){
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

function animatePress(currentColor){
    $("#" + currentColor).addClass("pressed");

    setTimeout(function() {
        $("#" + currentColor).removeClass("pressed");
    }, 100);
}








