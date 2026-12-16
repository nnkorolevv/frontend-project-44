import greetUser from "./cli.js";
import readlineSync from "readline-sync";

const roundsCount = 3

const startGame = (generateRound, description) => {
  const name = greetUser()

  console.log(description)

  for (let i = 0; i < roundsCount; i++) {
    const [question, correctAnswer] = generateRound()

    console.log(`Question: ${question}`)

    const answer = readlineSync.question("Your answer: ")

    if (answer === String(correctAnswer)) {
      console.log('Correct!')
    } else {
      console.log(
        `'${answer}' is the wrong answer ;(. Correct answer was '${correctAnswer}'`
      )
      console.log(`Let's try again, ${name}!`)
      return
    }
  }

  console.log(`Congratulations, ${name}!`)
}

export default startGame