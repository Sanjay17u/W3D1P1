import React, { useState } from 'react'
import { Text, View } from 'react-native'
import HomeScreen from './src/component/HomeScreen.js'
import DetailsScreen from './src/component/DetailsScreen.js'




function App() {

  const [currentScreen, setCurrentScreen] = useState("home")

  return (
    <>
      {
        currentScreen === 'home' ? (
          <HomeScreen goToDetails={() => setCurrentScreen('details')} />
        ) : (
            <DetailsScreen goBack={() => setCurrentScreen('home')}  />
        )
      }
    </>
  )  
}


export default App
