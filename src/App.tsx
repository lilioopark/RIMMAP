import React, { useState, type ChangeEvent } from 'react' 
import './App.css'
import {loadXml} from './xmlParser.ts'
function App() {
  const [count, setCount] = useState(0)
  const change = function(e:React.ChangeEvent<HTMLInputElement>){
    if(e.target.files)
      loadXml(e.target.files);
  }
  return (
    <div>
      <input type="file" accept='.xml' onChange={change}
      webkitdirectory="" 
      multiple/>
    </div>
  )
}

export default App
