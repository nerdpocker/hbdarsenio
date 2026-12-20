const btnPlay = document.querySelector('#button .mulai')
const messege1 = document.querySelector('.messege-box1')
const messege2 = document.querySelector('.messege-box2')
const messege2P = document.querySelector('.messege-box2 .pesan p')
const hilang1 = document.querySelector('.hilang1')
const hilang2 = document.querySelector('.hilang2')
const nama = document.querySelectorAll('.nama h2')[0]
const nama1 = document.querySelectorAll('.nama h2')[1]
const waktu = document.getElementById('waktu')
const jam = waktu.querySelector('h1')
const hari = waktu.querySelector('p')
const body = document.querySelector('.body')
const audio = document.querySelector('.audio')

body.classList.add('background1')

const date = new Date()
const hour = String(date.getHours()).padStart(2, '0')
const minutes = String(date.getMinutes()).padStart(2, '0')
const tgl = date.getDate()
const year = date.getFullYear()

hari.innerHTML = `${dayID()}, ${tgl} ${monthID()} ${year}`
jam.innerHTML = `${hour}:${minutes}`


// ================================
// ISI PESAN
// ================================

const pengirim = "Gishara"

const pesan = `I hope you have a lovely day and get to enjoy every little moment of it. i hope this new age brings you more happiness, good health, and lots of beautiful things. and may life always be kind to you.

Things may be different now, but i’ll always wish the best for you. i genuinely hope you’re happy and doing well. enjoy your special day!

Aku bangga sekali sama kamu. terimakasih ya, sudah bertahan, sudah mau terlahir ke bumi. 
Aku merayakanmu -love you, always.🤍.`

nama.innerHTML = pengirim
nama1.innerHTML = pengirim


// ================================
// TOMBOL MULAI
// ================================

btnPlay.addEventListener('click', () => {
  audio.play().catch(() => {})

  messege1.style.display = "block"
  messege1.style.transform = "translateX(0)"

  btnPlay.style.display = "none"
  hilang1.style.display = "block"
})


// ================================
// TOMBOL BUKA PESAN -> LANGSUNG MENGETIK
// ================================

hilang1.addEventListener('click', () => {
  messege1.style.display = "none"
  messege2.style.transform = "translateX(0)"

  hilang1.style.display = "none"
  hilang2.style.display = "none"

  let i = 0
  const speed = 50
  messege2P.innerHTML = ""

  const paragraf = pesan.split('\n\n')
  
  const typeWriter = () => {
  if (i < pesan.length) {
    const char = pesan.charAt(i)
    messege2P.innerHTML += char === '\n' ? '<br>' : char
    i++

    messege2.classList.remove('kelip')
    setTimeout(typeWriter, speed)
  } else {
    // ...sama seperti sebelumnya
  }
}
  const typeWriter = () => {
    if (i < pesan.length) {
      messege2P.innerHTML += pesan.charAt(i)
      i++

      messege2.classList.remove('kelip')
      setTimeout(typeWriter, speed)
    } else {
      messege2.classList.add('kelip')

      body.classList.replace('background1', 'background2')
      body.classList.add('muncul')

      hilang2.style.display = "block"
    }
  }

  typeWriter()

  
})
