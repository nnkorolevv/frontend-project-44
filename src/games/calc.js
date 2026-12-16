import lodash from "lodash"
import startGame from "../index.js";

const generateRound = (operations) => {
  const num1 = lodash.random(1, 30)
  const num2 = lodash.random(1, num1)

  const currentOperation = lodash.sample(operations)
  operations.splice(operations.indexOf(currentOperation), 1) // Исключить повторные операции

  let correctAnswer
  switch (currentOperation) {
    case '+':
      correctAnswer = num1 + num2
      break
    case '-':
      correctAnswer = num1 - num2
      break
    case '*':
      correctAnswer = num1 * num2
      break
  }

  const question = `${num1} ${currentOperation} ${num2}`

  return [question, correctAnswer]
}

const playCalcGame = () => {
  const operations = ["+", "-", "*"]

  startGame(
    () => generateRound(operations),
    "What is the result of the expression?"
  )
}

export default playCalcGame