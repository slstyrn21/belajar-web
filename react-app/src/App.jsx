import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './style.css'
import Welcome from './components/welcome'
import Counter from './components/Counter'

function App() {
  let people = [
    {name: "Leehan", job: "Programmer", color: "pink"},
    {name: "Taesan", job: "Composer"},
    {name: "Jaehyun", job: "Rapper", color: "pink"},
    {name: "Riwoo", job: "Dancer"},
  ]

  return (
    <>
      <div className="container">
        { people.map((item, index) => (
          <Welcome key={index} name={item.name} job={item.job} color={item.color}/>
        ))}
        {/* <Welcome name={people.name} job={people.job}></Welcome> */}
      </div>
      <div>
          <Counter/>
          <Counter start={100} />
          <Counter start={-30} />
        </div>
    </>
  )
}

export default App

// tes