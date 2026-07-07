let tabuleiro = [
  ['', '', ''],
  ['', '', ''],
  ['', '', '']
]

let playerTurn = ''
let gameOver = false
let started = false

const gameBoard = document.querySelector('.game-board')
const boardRegions = document.querySelectorAll('.game-board span')
const h1 = document.querySelector('#turn-text')

const player1 =  document.getElementById('player1')
const player2 = document.getElementById('player2')
const start = document.querySelector('#start')


function updateTitle() {
  const playerInput = document.getElementById(playerTurn)
  document.getElementById('player').innerText = playerInput.value

  if(playerTurn === 'player1') {
    player1.classList.add('focus')
    player2.classList.remove('focus')
  } else if(playerTurn === 'player2') {
    player2.classList.add('focus')
    player1.classList.remove('focus')
  }
}

function iniciandoJogo() {

    if(player1.value.trim() === '' || player2.value.trim() === '') {
      player1.placeholder = 'Digite aqui'
      player2.placeholder = 'Digite aqui'
      return
    }

   if(!started) {
    player1.disabled = true
    player2.disabled = true
    start.innerHTML = 'Recomeçar'
    start.classList.add('re-start')
    started = true

  tabuleiro = [
  ['', '', ''],
  ['', '', ''],
  ['', '', '']
  ]

  playerTurn = 'player1'
  h1.innerHTML = 'Vez de: <span id="player"></span>'
  updateTitle()
  return

  } else {
  
    player1.disabled = false
    player2.disabled = false

  start.innerHTML = 'Começar'
  start.classList.remove('re-start')
  h1.classList.remove('winner')
  started = false
  gameOver = false

   tabuleiro = [
  ['', '', ''],
  ['', '', ''],
  ['', '', '']
  ]

  boardRegions.forEach(region => {
    region.classList.remove('win')
    region.classList.remove('x-color', 'o-color')
    region.innerHTML = ''
  })

  playerTurn = ''
  h1.innerHTML = 'TIC TAC TOE'
  }
}


function turn() {
  playerTurn = playerTurn === 'player1' ? 'player2' : 'player1'
}

gameBoard.addEventListener('click', (ev) => {

    if(!started || gameOver) return

  const span = ev.target.closest('.area')

  if(!span) return
  
  const region = span.dataset.region
  const rowColumnPair = region.split('.')
  const row = rowColumnPair[0]
  const column = rowColumnPair[1]

  if(tabuleiro[row][column] !== '') return

  const simbolo = playerTurn === 'player1' ? 'X' : 'O'

  span.classList.add(simbolo === 'X' ? 'x-color' : 'o-color')

    tabuleiro[row][column] = simbolo
    span.innerText = simbolo
 
    

    console.table(tabuleiro)
    const regions = verificarVitoria()
    if(regions.length > 0) {
      handleWin(regions)
    } else if(!tabuleiro.flat().includes('')){
      h1.innerHTML = 'Empate!'
      h1.classList.add('winner')
      gameOver = true
    } else {
      turn()
      updateTitle()
    }
})

function handleWin(regions) {
  regions.forEach(region => {
        document.querySelector('[data-region="' + region + '"]').classList.add('win')
      })

  const playerInput = document.getElementById(playerTurn).value
  h1.innerHTML = playerInput + ' venceu!'
  h1.classList.add('winner')
  gameOver = true
    
}


function verificarVitoria() {
  const regioesVitoria = []

  if(tabuleiro[0][0] !== '' && tabuleiro[0][0] === tabuleiro[0][1] && tabuleiro[0][0] === tabuleiro[0][2]) {
    regioesVitoria.push('0.0', '0.1', '0.2')
  }
  if(tabuleiro[1][0] !== '' && tabuleiro[1][0] === tabuleiro[1][1] && tabuleiro[1][0] === tabuleiro[1][2]) {
    regioesVitoria.push('1.0', '1.1', '1.2')
  }
  if(tabuleiro[2][0] !== '' && tabuleiro[2][0] === tabuleiro[2][1] && tabuleiro[2][0] === tabuleiro[2][2]) {
    regioesVitoria.push('2.0', '2.1', '2.2')
  }
  if(tabuleiro[0][0] !== '' && tabuleiro[0][0] === tabuleiro[1][0] && tabuleiro[0][0] === tabuleiro[2][0]) {
    regioesVitoria.push('0.0', '1.0', '2.0')
  }
  if(tabuleiro[0][1] !== '' && tabuleiro[0][1] === tabuleiro[1][1] && tabuleiro[0][1] === tabuleiro[2][1]) {
    regioesVitoria.push('0.1', '1.1', '2.1')
  }
  if(tabuleiro[0][2] !== '' && tabuleiro[0][2] === tabuleiro[1][2] && tabuleiro[0][2] === tabuleiro[2][2]) {
    regioesVitoria.push('0.2', '1.2', '2.2')
  }
  if(tabuleiro[0][0] !== '' && tabuleiro[0][0] === tabuleiro[1][1] && tabuleiro[0][0] === tabuleiro[2][2]) {
    regioesVitoria.push('0.0', '1.1', '2.2')
  }
  if(tabuleiro[0][2] !== '' && tabuleiro[0][2] === tabuleiro[1][1] && tabuleiro[0][2] === tabuleiro[2][0]) {
    regioesVitoria.push('0.2', '1.1', '2.0')
  }

  return regioesVitoria
}

start.addEventListener('click', iniciandoJogo)