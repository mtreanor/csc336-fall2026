import { useState } from 'react'

// A component is a function that returns what to show on the page.
function App() {
  // count: how many times *this* browser tab clicked. Only this tab knows about it.
  const [count, setCount] = useState(0)

  // The above is short hand for the below
  // let returnValue = useState(0);
  // let count = returnValue[0];
  // let setCount = returnValue[1];

  // total: how many times *everyone* clicked. The server keeps track of this.
  const [total, setTotal] = useState(0)

  async function buttonClick() {
    // Calling a setter tells React to run App again and redraw the page
    // with the new value.
    setCount(count + 1)

    // Ask the server to add one to its total, then show the number it sends back.
    let response = await fetch("/count")
    let data = await response.json()
    setTotal(data.total)
  }

  // Curly braces in JSX drop a JavaScript value into the HTML.
  return (
    <>
      <h1>Hello from App!</h1>
      <button onClick={buttonClick}>Click</button>
      <p>You clicked {count} times.</p>
      <p>Everyone has clicked {total} times.</p>
    </>
  )
}

export default App
