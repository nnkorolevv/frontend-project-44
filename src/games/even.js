import startGame from "../index.js";

let previousNum = null

const generateRound = () => {
  let randNum

  do {
    randNum = Math.trunc(Math.random() * 30)
  } while (randNum === previousNum) // Исключить повторные числа

  previousNum = randNum

  const correctAnswer = randNum % 2 === 0 ? "yes" : "no"

  return [randNum, correctAnswer]
}

const playEvenGame = () => {
  startGame(generateRound,
    "Answer \"yes\" if the number is even, otherwise answer \"no\".")

}

export default playEvenGame