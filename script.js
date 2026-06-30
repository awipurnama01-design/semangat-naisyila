const btn = document.getElementById("btn");
const pesan = document.getElementById("pesan");
const typing = document.getElementById("typing");
const musik = document.getElementById("musik");

const text = `💗 Hai Naisyila Amanda

Semangat yaa hari ini!

Jangan badmood yaa 😄
Jangan lupa makan 🍜
Jangan terlalu capek.

Semoga hari ini banyak hal baik yang datang buat kamu. 🌸`;

let index = 0;

btn.addEventListener("click", () => {

    // Tampilkan pesan
    pesan.style.display = "block";

    // Sembunyikan tombol
    btn.style.display = "none";

    // Putar musik (jika ada)
    musik.play().catch(() => {
        console.log("Musik tidak diputar.");
    });

    // Mulai efek mengetik
    ketik();
});

function ketik(){

    if(index < text.length){

        typing.innerHTML += text.charAt(index);

        index++;

        setTimeout(ketik,45);

    }

}

// Efek hati berjatuhan
setInterval(() => {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = ["💖","💕","💗","💞","❤️"][Math.floor(Math.random()*5)];

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (Math.random()*15+18)+"px";

    heart.style.animationDuration = (Math.random()*3+3)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

},350);