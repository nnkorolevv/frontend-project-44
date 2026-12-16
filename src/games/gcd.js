import lodash from "lodash"

import startGame from "../index.js"

const generateRound = () => {
  let a = lodash.random(1, 100)
  let b = lodash.random(1, 100)

  const question = `${a} ${b}`

  while (b !== 0) {
    const temp = b
    b = a % b
    a = temp
  }

  const correctAnswer = a

  return [question, correctAnswer]
}

const playGcdGame = () => {
  startGame(
    generateRound,
    "Find the greatest common divisor of given numbers."
    )
}

export default playGcdGame