import { useEffect } from 'react';
import './App.css'
import { auth } from "./firebase-config"
import { signInAnonymously, onAuthStateChanged } from "firebase/auth"
import { TextEditor } from './editor/text-editor';

function App() {

  //run function on page load
  //deps is [] so only runs once
  useEffect(() => {
    signInAnonymously(auth);
    onAuthStateChanged(auth, user => {
      if (user) {
        console.log("user: " + user.uid);
      }

    })
  }, []);

  return (
    <div className="App">
      <header>
        Real Time Editor
      </header>
      <TextEditor />
    </div>
  )
}

export default App
