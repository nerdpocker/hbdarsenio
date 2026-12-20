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

const pengirim = "Dede ndut"

const pesan = `hi, jericho sayang. happy 3rd menssive my love, 3 months with you, and i'm still grateful that our paths crossed. thank you for every little thing you do, for your patience, your affection, and for making my ordinary days feel a little more special. aku tahu hubungan kita nggak selalu berjalan mulus. ada kalanya kita sibuk, dan mungkin ada beberapa hal yang belum sepenuhnya kita pahami satu sama lain. but i hope we never get tired of figuring things out together, and i hope we get to share many more months together. i love you, sayang. aku mau jadi seseorang yang bisa kamu datangi ketika dunia terasa melelahkan, sama seperti bagaimana aku selalu senang punya kamu di hari-hari aku. i'm lucky to have you. i love you always, sayang.`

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