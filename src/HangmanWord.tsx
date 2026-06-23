
type HangmanWordProps={
    guessedLetters:string[]
    wordToGuess:string
    reveal?:boolean
}
/**
 * @brief this function controls the letters in the hangman game and the general appearance of the gamr
 * except from the hangman puppet
 */
export function HangmanWord({guessedLetters,wordToGuess,reveal=false}:HangmanWordProps){
    return (
    <div style={{
        display:"flex",
        gap:".25em",
        fontSize:"6rem",
        fontWeight:"bold",
        textTransform:"uppercase",
        fontFamily:"monospace"}}>
        
        {/**if i guess the letter the letter should appear on screen otherwise it will be displayed as invinsible */}
        {wordToGuess.split("").map((letter,index)=>(
            <span style={{borderBottom:".1em solid black"}}key={index}>
            <span style={{
                visibility:guessedLetters.includes(letter)||reveal
                ?"visible"
                :"hidden",
                color:!guessedLetters.includes(letter)&& reveal?"red":"black",
            }}>{letter}</span>
                
            </span>
            
        ))

        }
        </div>
    
)
}