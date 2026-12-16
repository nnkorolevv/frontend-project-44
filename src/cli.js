import readlineSync from "readline-sync"
import isEven from "./games/even.js";

const greetUser = () => {
  console.log("Welcome to the Brain Games!")

  const name = readlineSync.question('May I have your name? ')
  console.log(`Hello, ${name}!`)

  return name
}

export default greetUser