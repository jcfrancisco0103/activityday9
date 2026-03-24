import './style.css'

function checkTemperature(temp) {
  if (temp <= 0) return 'The temperature is at the freezing point.'
  if (temp >= 100) return 'The temperature is at the boiling point.'
  return 'The temperature is between freezing and boiling point.'
}

function evaluateGrade(score) {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 70) return 'C'
  return 'F'
}

function checkSpeed(speed) {
  if (speed > 100) return 'Overspeeding'
  return 'Within speed limit'
}

function checkAccess(age) {
  if (age < 13) return 'Not allowed'
  if (age <= 17) return 'Allowed only with guardian'
  return 'Allowed'
}

function sumToN(n) {
  let total = 0

  for (let i = 1; i <= n; i += 1) {
    total += i
  }

  return total
}

function sumEvenUpToN(n) {
  let total = 0

  for (let i = 2; i <= n; i += 2) {
    total += i
  }

  return total
}

document.querySelector('#app').innerHTML = `
  <main class="page">
    <section class="hero">
      <p class="eyebrow">Activity Day 9</p>
      <h1>JavaScript Function Checker</h1>
      <p class="intro">
        Try the six required activities below. Enter a value, click the button,
        and see the result instantly.
      </p>
    </section>

    <section class="grid">
      <article class="card">
        <h2>1. Temperature Checker</h2>
        <p>Checks whether the temperature is freezing point or boiling point.</p>
        <label for="temperature">Temperature</label>
        <input id="temperature" type="number" placeholder="Enter temperature" />
        <button id="temperature-btn" type="button">Check Temperature</button>
        <p class="result" id="temperature-result">Result will appear here.</p>
      </article>

      <article class="card">
        <h2>2. Grade Evaluator</h2>
        <p>Returns a grade based on the given score.</p>
        <label for="score">Score</label>
        <input id="score" type="number" placeholder="Enter score" />
        <button id="grade-btn" type="button">Evaluate Grade</button>
        <p class="result" id="grade-result">Result will appear here.</p>
      </article>

      <article class="card">
        <h2>3. Speed Checker</h2>
        <p>Checks if the driver is overspeeding. Speed limit is 100.</p>
        <label for="speed">Speed</label>
        <input id="speed" type="number" placeholder="Enter speed" />
        <button id="speed-btn" type="button">Check Speed</button>
        <p class="result" id="speed-result">Result will appear here.</p>
      </article>

      <article class="card">
        <h2>4. Age-Based Access</h2>
        <p>Checks if a person can enter a restricted zone.</p>
        <label for="age">Age</label>
        <input id="age" type="number" placeholder="Enter age" />
        <button id="access-btn" type="button">Check Access</button>
        <p class="result" id="access-result">Result will appear here.</p>
      </article>

      <article class="card">
        <h2>5. Sum 1 to N</h2>
        <p>Computes the sum of numbers from 1 up to N.</p>
        <label for="sum-n">Number</label>
        <input id="sum-n" type="number" placeholder="Enter a positive number" />
        <button id="sum-btn" type="button">Compute Sum</button>
        <p class="result" id="sum-result">Result will appear here.</p>
      </article>

      <article class="card">
        <h2>6. Even Numbers Sum</h2>
        <p>Adds all even numbers up to N.</p>
        <label for="even-n">Number</label>
        <input id="even-n" type="number" placeholder="Enter a positive number" />
        <button id="even-btn" type="button">Compute Even Sum</button>
        <p class="result" id="even-result">Result will appear here.</p>
      </article>
    </section>
  </main>
`

function getNumberValue(id) {
  return Number(document.querySelector(`#${id}`).value)
}

function setResult(id, message) {
  document.querySelector(`#${id}`).textContent = message
}

function requireNonNegativeWholeNumber(value, resultId) {
  if (!Number.isInteger(value) || value < 0) {
    setResult(resultId, 'Please enter a whole number that is 0 or greater.')
    return false
  }

  return true
}

document.querySelector('#temperature-btn').addEventListener('click', () => {
  const temp = getNumberValue('temperature')

  if (Number.isNaN(temp)) {
    setResult('temperature-result', 'Please enter a valid temperature.')
    return
  }

  setResult('temperature-result', checkTemperature(temp))
})

document.querySelector('#grade-btn').addEventListener('click', () => {
  const score = getNumberValue('score')

  if (Number.isNaN(score) || score < 0 || score > 100) {
    setResult('grade-result', 'Please enter a score from 0 to 100.')
    return
  }

  setResult('grade-result', `Grade: ${evaluateGrade(score)}`)
})

document.querySelector('#speed-btn').addEventListener('click', () => {
  const speed = getNumberValue('speed')

  if (Number.isNaN(speed) || speed < 0) {
    setResult('speed-result', 'Please enter a valid speed.')
    return
  }

  setResult('speed-result', checkSpeed(speed))
})

document.querySelector('#access-btn').addEventListener('click', () => {
  const age = getNumberValue('age')

  if (!requireNonNegativeWholeNumber(age, 'access-result')) {
    return
  }

  setResult('access-result', checkAccess(age))
})

document.querySelector('#sum-btn').addEventListener('click', () => {
  const n = getNumberValue('sum-n')

  if (!requireNonNegativeWholeNumber(n, 'sum-result')) {
    return
  }

  setResult('sum-result', `Sum from 1 to ${n}: ${sumToN(n)}`)
})

document.querySelector('#even-btn').addEventListener('click', () => {
  const n = getNumberValue('even-n')

  if (!requireNonNegativeWholeNumber(n, 'even-result')) {
    return
  }

  setResult('even-result', `Even number sum up to ${n}: ${sumEvenUpToN(n)}`)
})
