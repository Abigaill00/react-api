import { useState, useEffect } from 'react'
import axios from 'axios';

function ActorList() {
  const [actors, setActors] = useState([]);

  useEffect(() => {
    axios.get('https://lanciweb.github.io/demo/api/actors/')
      .then(response => {
        setActors(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the actors!', error);
      });

    console.log(actors);
  }, []);

  return (
    <>
      <div>
        <h1>Lista Attrici</h1>
      </div>
    </>
  )
}

export default App
