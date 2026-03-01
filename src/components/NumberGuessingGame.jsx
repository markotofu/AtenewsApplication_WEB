import {useState} from 'react'

function NumberGuessingGame() {

    const randomize = () => {
        return Math.floor(Math.random() * 100) + 1
    }

    const [randomNumber, setRandomNumber] = useState(randomize());

    const [isChecked, setIsChecked] = useState(false);
    const [guess, setGuess] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [displaySign, setDisplaySign] = useState('');
    const [hasGuessed, setHasGuessed] = useState(false);

    const [rolling, setRolling] = useState(false);
    const possibleSet = ['>', '<', '='];

    function animateAnswer(){
        if (guess === '' || rolling) {
            return;
        }

        setAttempts(attempts + 1);
        setHasGuessed(true);

        const correctAnswer = checkAnswer();

        if (isChecked) {
            // Fast mode - no animation
            setDisplaySign(correctAnswer);
        } else {
            // Animate mode
            setRolling(true);
            let currentIndex = 0;
            let iterations = 0;
            const maxIterations = 15;
            
            const runAnimation = () => {
                if (iterations >= maxIterations) {
                    setDisplaySign(correctAnswer);
                    setRolling(false);
                    return;
                }
                
                setDisplaySign(possibleSet[currentIndex % 3]);
                currentIndex++;
                iterations++;
                
                // Delay increases with each iteration (starts fast, slows down)
                const delay = 50 + iterations * 30;
                setTimeout(runAnimation, delay);
            };
            
            runAnimation();
        }
    }

    function checkAnswer(){
        if (guess < randomNumber) {
            return possibleSet[1]; // '<'
        } else if (guess > randomNumber) {
            return possibleSet[0]; // '>'
        } else {
            return possibleSet[2]; // '='
        }
    }

    function resetGame(){
        setRandomNumber(randomize());
        setGuess('');
        setAttempts(0);
        setDisplaySign('');
        setHasGuessed(false);
        setRolling(false);
    }

    return (
        <div className="main-content">
            <h1>Number Guessing Game</h1>
            <div className="game-container">
                <p> A higher or lower game, we pick a number, you guess! <br/> You have 10 attempts and the range is 1-100.</p>
            <div id="higherorlower">
                <div className="number">
                    {hasGuessed ? (
                        <>{guess} {displaySign} Target Number</>
                    ) : (
                        <>___ Target Number</>
                    )}
                </div>
            </div>
            <div style={{color: 'rgba(255, 255, 255, 0.85)', textShadow: '0 0 4px rgba(255, 255, 255, 0.3), 0 0 8px rgba(255, 255, 255, 0.15)'}}>
                <input type="checkbox" 
                       checked={isChecked}
                       onChange={() => setIsChecked(!isChecked)}
                       style={{cursor: 'pointer', marginRight: '0.5rem'}}
                />
                Fast Mode
            </div>

            <div className="guess-input-container">
                <input 
                    type="number" 
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    placeholder="Enter your guess..."
                    min="1"
                    max="100"
                    disabled={rolling || attempts >= 10 || displaySign === '='}
                />
                <button 
                    onClick={animateAnswer}
                    disabled={rolling || attempts >= 10 || displaySign === '='}
                >
                    Guess!
                </button>
            </div>

            <p>Attempts left: {10 - attempts}</p>

            {displaySign === '=' && !rolling && (
                <p style={{color: '#fff', fontSize: '1.5rem', fontWeight: 'bold', textShadow: '0 0 10px rgba(100, 255, 100, 0.8), 0 0 20px rgba(100, 255, 100, 0.5)'}}>
                    WOOHOOO!! You won! The number was {randomNumber}.
                </p>
            )}

            {attempts >= 10 && displaySign !== '=' && !rolling && (
                <p style={{color: '#fff', fontSize: '1.5rem', fontWeight: 'bold', textShadow: '0 0 10px rgba(255, 100, 100, 0.8), 0 0 20px rgba(255, 100, 100, 0.5)'}}>
                    Game Over! The number was {randomNumber}
                </p>
            )}

            {(displaySign === '=' || attempts >= 10) && !rolling && (
                <button 
                    onClick={resetGame}
                    style={{
                        padding: '0.75rem 2rem',
                        fontSize: '1rem',
                        fontWeight: '600',
                        backgroundColor: 'transparent',
                        color: 'white',
                        border: '2px solid rgba(255, 255, 255, 0.8)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        marginTop: '1rem',
                        fontFamily: 'Poppins, sans-serif',
                        transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.borderColor = '#fff';
                        e.target.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.6)';
                        e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.8)';
                        e.target.style.boxShadow = 'none';
                        e.target.style.transform = 'scale(1)';
                    }}
                >
                    Play Again
                </button>
            )}
            
            </div>
        </div>
    )
}

export default NumberGuessingGame
