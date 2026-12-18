import startGame from "../index.js";
import lodash from "lodash";

const generateProgression = () => {
  const start = lodash.random(2, 15)
  const step = lodash.random(2, 8)
  const length = lodash.random(5, 10)

  const hiddenElement = lodash.random(0, length - 1)

  const progression = []
  for (let index = 0; index < length; index++) {
    const currentElement = start + index * step

    progression.push(currentElement)
  }

  return [progression, hiddenElement]
}

const generateRound = () => {
  const [progression, hiddenElement] = generateProgression()

  const correctAnswer = progression[hiddenElement]

  progression[hiddenElement] = ".."
  const question = progression.join(" ")

  return [question, correctAnswer]
}

const playProgressionGame = () => {
  startGame(
    generateRound,
    "What number is missing in the progression?"
    )
}

export default playProgressionGame