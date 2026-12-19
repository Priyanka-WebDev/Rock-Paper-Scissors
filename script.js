
let userscore = 0;
let compscore = 0;

const userscorepara = document.querySelector('#user-score');
const compscorepara = document.querySelector('#comp-score');

const choices = document.querySelectorAll('.choise');
const msg = document.querySelector('#msg');

// Generate computer choice

const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx];
};

// Draw game

const drowgame = () => {
    msg.innerText = "🤝 It's a draw! Play again!";
    msg.style.backgroundColor = '#263b59';
};

// Show winner

const showwinner = (userwin, userchoice, compchoice) => {
    if (userwin) {
        userscore++;
        userscorepara.innerText = userscore;

        msg.innerText = `🎉 You win! ${userchoice} beats ${compchoice}!`;
        msg.style.backgroundColor = 'green';
    } else {
        compscore++;
        compscorepara.innerText = compscore;

        msg.innerText = `😢 You lost! ${compchoice} beats ${userchoice}!`;
        msg.style.backgroundColor = 'red';
    }
};

// Play game

const playgame = (userchoice) => {

    const compchoice = genCompChoice();

    if (userchoice === compchoice) {
        drowgame();
    } else {
        let userwin = true;

        if (userchoice === 'rock') {
            userwin = compchoice === 'paper' ? false : true;
        }
        else if (userchoice === 'paper') {
            userwin = compchoice === 'scissors' ? false : true;
        }
        else {
            userwin = compchoice === 'rock' ? false : true;
        }

        showwinner(userwin, userchoice, compchoice);
    }
};

// Add click events

choices.forEach((choice) => {

    choice.addEventListener('click', () => {

        const userchoice = choice.getAttribute('id');

        playgame(userchoice);

    });

});
