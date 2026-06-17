import { select } from "@inquirer/prompts";

const beats:  Record<string, string> = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper'
}

function resolveTurn(user: string, computer: string) {
    if (user === computer) return 'draw';
    if (beats[user] === computer) return 'user'
    return 'computer'
}

async function main() {
    const choices = ["rock", "paper", "scissors"];
    const userChoice = await select({
        message: "Choose rock, paper, or scissors:",
        choices,
    });

    const computerChoice = choices[Math.floor(Math.random() * 3)]

    if (userChoice && computerChoice) {
        console.log(`You: ${userChoice}\nComputer: ${computerChoice}`)
        const result = resolveTurn(userChoice, computerChoice);
        if (result === 'user') console.log('\nYou win!')
        if (result === 'computer') console.log('\nComputer wins!')
        if (result === 'draw') console.log('\nDraw!')
    }
}

main()