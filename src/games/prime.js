import lodash from "lodash";

import startGame from "../index.js";

const generateRound = () => {
  const n = lodash.random(1, 30)

  let isPrime = true

  if (n < 2) {
    isPrime = false
  } else if (n === 2) {
    isPrime = true
  } else if (n % 2 === 0) {
    isPrime = false
  } else {
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
      if (n % i === 0) {
        isPrime = false
        break
      }
    }
  }

  const correctAnswer = isPrime ? "yes" : "no"

  return [n, correctAnswer]
}

const playPrimeGame = () => {
  startGame(
    generateRound,
    "Answer \"yes\" if given number is prime. Otherwise answer \"no\"."
  )
}

export default playPrimeGame