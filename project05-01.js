"use strict";
/*    JavaScript 7th Edition
      Chapter 5
      Project 05-01

      Project to present an online quiz with a countdown clock
      Author: CHRISTINA OROS
      Date:   April 19, 2026

      Filename: project05-01.js
*/

// Constants to set the time given for the quiz in seconds
// and the correct answers to each quiz question
// Step 8: quizTime increased to 90 seconds
const quizTime = 90;
const correctAnswers = ["10", "4", "-6", "5", "-7"];

// Elements in the quiz page
let startQuiz = document.getElementById("startquiz");
let quizClock = document.getElementById("quizclock");
let overlay   = document.getElementById("overlay");

// Initialize the quiz clock display to the starting time
quizClock.value = quizTime;

// Initialize timeLeft to track how many seconds remain
let timeLeft = quizTime;

// ============================================================
// Step 3: Declare the timeID variable (no initial value)
// This will store the ID returned by setInterval()
// so we can cancel it later with clearInterval()
// ============================================================
let timeID;

// ============================================================
// Step 4: Declare questionList using querySelectorAll()
// This selects all input elements inside div#quiz
// and stores them as a node list we can loop through
// ============================================================
let questionList = document.querySelectorAll("div#quiz input");


// ============================================================
// Step 5: Add onclick event handler to the Start Quiz button
// When clicked, the anonymous function:
//   - Changes the overlay class to "showquiz" so the quiz is visible
//   - Starts the countdown by calling setInterval() every 1000ms
//   - Stores the interval ID in the global timeID variable
// ============================================================
startQuiz.onclick = function() {

   // Remove the overlay so the student can see and interact with the quiz
   overlay.className = "showquiz";

   // Start repeating the countdown() function every 1 second (1000 ms)
   // Store the interval ID so we can stop it later with clearInterval()
   timeID = setInterval(countdown, 1000);
};


// ============================================================
// Step 6: Create the countdown() function
// This function runs every second while the quiz is active
// It counts down the clock and handles what happens when time runs out
// ============================================================
function countdown() {

   // Check if time has run out
   if (timeLeft === 0) {

      // Step 6a: Cancel the repeating interval — quiz is over
      clearInterval(timeID);

      // Step 6b: Call checkAnswers() and store the number correct
      let totalCorrect = checkAnswers();

      // Step 6c: If the student got every question right, congratulate them
      if (totalCorrect === correctAnswers.length) {
         alert("Congratulations! You got 100%!");

      } else {

         // Step 6c (else): Tell the student how many they got wrong
         let totalWrong = correctAnswers.length - totalCorrect;
         alert("You got " + totalWrong + " incorrect answer(s) out of " +
               correctAnswers.length + " questions. Try again!");

         // Reset the clock back to the full quiz time
         timeLeft = quizTime;

         // Update the clock display
         quizClock.value = timeLeft;

         // Hide the quiz again with the overlay until they start again
         overlay.className = "hidequiz";
      }

   } else {

      // Time is still remaining — tick the clock down by one second
      // Step 6 (else): Decrease timeLeft by 1
      timeLeft--;

      // Update the clock display to show the new time remaining
      quizClock.value = timeLeft;
   }
}


/*------------- Function to check the student answers ----------------*/
// This function loops through all question inputs,
// compares each answer to the correctAnswers array,
// marks wrong answers with the "wronganswer" class (turns them red),
// and returns the total number of correct answers
function checkAnswers() {
   let correctCount = 0;
   
   for (let i = 0; i < questionList.length; i++) {
      if (questionList[i].value === correctAnswers[i]) {
         correctCount++;
         questionList[i].className = "";
      } else {
         questionList[i].className = "wronganswer";
      }      
   }
   return correctCount;
}
