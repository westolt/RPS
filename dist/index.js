import { select } from "@inquirer/prompts";
async function main() {
    console.clear();
    const choices = ["rock", "paper", "scissors"];
    const userChoice = await select({
        message: "Choose rock, paper, or scissors:",
        choices,
    });
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    if (userChoice && computerChoice) {
        console.log(`You: ${userChoice}\nComputer: ${computerChoice}`);
    }
}
main();
//# sourceMappingURL=index.js.map