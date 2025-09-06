import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import {UC,LC,NC,SC} from'./data/PassChar';

function App() {
  let [uppercase,setUppercase]=useState(false)
  let [lowercase,setLowercase]=useState(false)
  let [number,setNumber]=useState(false)
  let [symbol,setSymbol]=useState(false)
  let [passwordlen,setPasswordlen]=useState(10)
  let [fPass,setPass]=useState('')

  let createPassword=()=>{
    let finalPass='' 
    let charSet=''
     if(uppercase || lowercase || number || symbol){
        if(uppercase)charSet+=UC;
        if(lowercase)charSet+=LC;
        if(number)charSet+=NC;
        if(symbol)charSet+=SC
        for(let i=0;i<passwordlen;i++){
          finalPass+=charSet.charAt(Math.floor(Math.random()*charSet.length))
        }
        setPass(finalPass)
     }
     else{
      alert("Please one CheckBox!.....")
     }
  }

  let copyPass=()=>{
    navigator.clipboard.writeText(fPass)
  }

  return (
    <>
      <div className='passwordBox'>
        <h2>Password Generator</h2>
        
        <div className='passwordBoxin'>
          <input type='text' value={fPass} readOnly/><button onClick={copyPass}>Copy</button>
        </div>

        <div className='passLength'>
          <label>Password length</label>
          <input type='number'max={20} min={10} value={passwordlen} onChange={(event)=>setPasswordlen(event.target.value)}/>
        </div>

        <div className='passLength'>
          <label>Include uppercase letters</label>
          <input type='checkbox' checked={uppercase} onChange={()=>setUppercase(!uppercase)}/>
        </div>

        <div className='passLength'>
          <label>Include lowercase letters</label>
          <input type='checkbox' checked={lowercase} onChange={()=>setLowercase(!lowercase)}/>
        </div>

        <div className='passLength'>
          <label>Include numbers </label>
          <input type='checkbox' checked={number} onChange={()=>setNumber(!number)}/>
        </div>

        <div className='passLength'>
          <label>Include symbols</label>
          <input type='checkbox' checked={symbol} onChange={()=>setSymbol(!symbol)}/>
        </div>

        <button className='btn' onClick={createPassword}>
          Generate Password
        </button>
      </div>
    </>
  );
}

export default App;
