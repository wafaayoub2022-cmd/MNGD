
let arb = function arb() {
    let word = document.getElementById("word");
    let submit = document.getElementById("submit");
    let reselt = document.getElementById("reselt");
    let copierBtn = document.getElementById("copierBtn");
    let reset = document.getElementById("reset");
    let title = document.title;
    let hide = null;
    let toastTimer = null;
    let alphabit = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي7";

    reset.onclick = function () {
        window.location.reload()
    }
    submit.onclick = function (event) {
        event.preventDefault()
        let value = word.value;
        let newWord = ""
        for (let i = 0; i < value.length; i++) {
            let letter = value[i];
            let index = alphabit.indexOf(letter);
            if (letter == 7) {
                newWord += 7;
                continue;
            }
            if (index === -1) {
                newWord += letter;
                continue;
            }
            newWord += alphabit[index + 1];
        }
        reselt.value = newWord
        title = reselt.value;
        word.oninput = function () {
            let value = word.value;
            let newWord = ""
            for (let i = 0; i < value.length; i++) {
                let letter = value[i];
                let index = alphabit.indexOf(letter);
                if (letter == 7) {
                    newWord += 7;
                    continue;
                }
                if (index === -1) {
                    newWord += letter;
                    continue;
                }

                newWord += alphabit[index + 1];
            }
            reselt.value = newWord
            title = reselt.value
        }
    }
    copierBtn.onclick = async function (event) {
        event.preventDefault()
        clearTimeout(toastTimer);
        try {
            await navigator.clipboard.writeText(reselt.value);
            toastTimer = setTimeout(function () {
                copierBtn.innerText = " !تم النسخ  ";
                copierBtn.style.background = "green";
                copierBtn.style.border = "#000";
                hide = setTimeout(function () {
                    copierBtn.innerText = "النسخ"
                    copierBtn.style.background = ""
                }, 2000)
            }, 50);
        } catch (err) {
            toastTimer = setTimeout(function () {
                copierBtn.innerText = "لم يتم النسخ";
                copierBtn.style.background = "#ac1212"
                copierBtn.style.border = "#000";
                hide = setTimeout(function () {
                    copierBtn.innerText = "النسخ"
                    copierBtn.style.background = ""

                }, 1000)
            }, 500);
        }
    }

    gsap.from("#title",{
        scale:1.5,
        yoyo:true,
        repeat:2,
        ease:"elastic.inout",
    })

}
arb()

let MNGD = function mngd() {

}
mngd()
// document.addEventListener("DOMContentLoaded", animationX);