import { useState } from 'react'
import TopBar from './components/topBar.jsx'
import AboutMe from './components/aboutMe.jsx'
import NumberGuessingGame from './components/NumberGuessingGame.jsx'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('about')

  const handleGameClick = () => {
    if (currentView === 'about') {
      setCurrentView('game')
    } else {
      setCurrentView('about')
    }
  }

  let displayName
  let componentToShow

  if (currentView === 'about') {
    displayName = "Number Guessing Game"
    componentToShow = <AboutMe/>
  } else {
    displayName = "About Me"
    componentToShow = <NumberGuessingGame/>
  }

  return (
    <>
      <div> 
        <TopBar gameName={displayName} onGameClick={handleGameClick}/>

        {componentToShow}

      </div>
    </>

  )
}

export default App
