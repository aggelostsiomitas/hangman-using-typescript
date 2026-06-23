import {useCallback, useEffect, useState } from "react"
import words from "./wordList.json"
import { HangmanDrawing } from "./HangmanDrawing"
import { HangmanWord } from "./HangmanWord"
import { Keyboard } from "./Keyboard"


function getWord(){
  return words[Math.floor(Math.random()*words.length)]
}

function App() {
  const [wordToGuess,setWordToGuess]=useState(getWord)

  const [guessedLetters,setGuessedLetters]=useState<string []>([])
  

  const incorrectLetters=guessedLetters.filter(
    letter=>!wordToGuess.includes(letter))



  const isLoser=incorrectLetters.length>=6
  
  const isWinner=wordToGuess 
    .split("")
    .every(letter=>guessedLetters.includes(letter))
    
  
    /**
     * @brief this function adds the letter that was guessed by the user in the array
     * @param letter the letter that was guessed by the user
     */
  const addGuessedLetter=useCallback((letter:string)=>{
     if(guessedLetters.includes(letter)||isLoser ||isWinner) return 
  
    //add the letter to the array
    setGuessedLetters(currentLetters=>[...currentLetters,letter])
  },[guessedLetters,isLoser,isWinner])



  /**
   * @brief this function handles the entire game the user guesses letters i add them to the array
   * and if the user is wrong i add a body part
   */
  useEffect(()=>{
    const handler=(e:KeyboardEvent)=>{
      const key=e.key

      //if the key is not a letter from a to z just ignore it 
      if(!key.match(/^[a-z]$/)) return 

      e.preventDefault()
      addGuessedLetter(key)
    }
    document.addEventListener("keypress",handler)

    return ()=>{
      document.removeEventListener("keypress",handler)
    }
  },[guessedLetters])



  useEffect(()=>{
     const handler=(e:KeyboardEvent)=>{
      const key=e.key

      //if i press the Enter key i get a new word to guess
      if(key!=="Enter") return 

      e.preventDefault()
      setGuessedLetters([])

      setWordToGuess(getWord())
    }
    document.addEventListener("keypress",handler)

    return ()=>{
      document.removeEventListener("keypress",handler)
    }
  },[])


  return (<div style={{
    maxWidth: "800px",
    display:"flex",
    flexDirection:"column",
    gap:"2rem",
    margin:"0 auto",
    alignItems:"center"
  }}> 
    <div style={{fontSize:"2rem",textAlign:"center"}}>
      {isWinner &&"Winner! -Refresh to try again"}
      {isLoser && "Nice Try - Refresh to try again"}
    </div>
    <HangmanDrawing numberOfGuesses={incorrectLetters.length}/>
    <HangmanWord 
    reveal={isLoser}
    guessedLetters={guessedLetters} 
    wordToGuess={wordToGuess}/>
   <div style={{alignSelf:"stretch"}}>
    <Keyboard 
    disabled={isWinner ||isLoser}
    activeLetters={guessedLetters.filter(letter=>wordToGuess.includes(letter))}
    inactiveLetters={incorrectLetters}
    addGuessedLetter={addGuessedLetter}
    /></div>
    
  </div>
)}

export default App