import React, { useState, useRef, useEffect } from 'react';
import FruitList from './FruitList';
import { v4 as uuidv4 } from 'uuid';

const LOCAL_STORAGE_KEY = 'friutApp.friuts'

function App() {
  const [fruits, setFruits] = useState([])
  const fruitNameRef = useRef()

  useEffect(() => {
    const storedFriuts = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY))
    if (storedFriuts) setFruits(storedFriuts)
  }, [])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(fruits))
  }, [fruits])

  function toggleFruit(id) {
    const newfruits = [...fruits]
    const fruit = newfruits.find(fruit => fruit.id === id)
    fruit.complete = !fruit.complete
    setFruits(newfruits)
  }

  function handleAddFruits() {
    const name = fruitNameRef.current.value
    if (name === '') return
    setFruits(prevFruits => {
      return [...prevFruits, { id: uuidv4(), name: name, complete: false }]
    })
    fruitNameRef.current.value = null
  }

  function handleClearFruits() {
    const newFruits = fruits.filter(fruit => !fruit.complete)
    setFruits(newFruits)
  }

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', fontFamily: 'Arial' }}>
      <h2 style={{ textAlign: 'center' }}>🍎 Жимсний жагсаалт</h2>
      <FruitList fruits={fruits} toggleFruit={toggleFruit} />
      <div style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
        <input
          ref={fruitNameRef}
          type="text"
          placeholder="Жимс нэмэх..."
          style={{ padding: '8px', flex: 1, borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button
          onClick={handleAddFruits}
          style={{ padding: '8px 12px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >Жагсаалт нэмэх</button>
        <button
          onClick={handleClearFruits}
          style={{ padding: '8px 12px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >Арилгах</button>
      </div>
      <div style={{ marginTop: '10px', color: 'gray' }}>
        {fruits.filter(fruit => !fruit.complete).length} -ийг нэмсэн
      </div>
    </div>
  )
}

export default App;