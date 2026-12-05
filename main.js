 let word = document.getElementById("word");
 let submit = document.getElementById("submit");
 let reselt = document.getElementById("reselt");
 let copierBtn = document.getElementById("copierBtn");
 let reset = document.getElementById("reset");
 let title = document.title;
 let hide = null;
 let toastTimer = null;
 let alphabit = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي7";
 let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

 reset.onclick = function () {
     window.location.reload()
 }
 submit.onclick = function (event) {
     event.preventDefault()
             let value = word.value;
        let newWord = ""
         for (let i = 0; i < value.length; i++) {
             let letter = value[i];
             let index = alphabit.indexOf(letter)

             if (letter === " " || letter === "." || letter === "," || letter === ",") {
                 newWord += " "
                 continue;
             } else if (letter === "ة") {
                 newWord += "ث";
                 continue;
             }
             for (let y = 0; y < numbers.length; y++) {
                 if (letter == numbers[y]) {
                     newWord += numbers[y];
                     continue;
                 }
             }

             if (value.includes("الله") || value.includes("لله")) {
                 newWord = "الله اكبر ";
                 continue
             }

             if (index == -1) {
                 reselt.value = "لم يتم ايجاد هذا النص ضمن قاعدةالبيانات"
                 return
             }
             if (letter === "!") {
                 newWord += "!"
                 continue
             }
             if (letter === "?" || letter === "?") {
                 newWord += "?"
                 continue
             }
             newWord += alphabit[index + 1];
         }
         reselt.value = newWord
         title = reselt.value
     word.oninput = function () {
         let value = word.value;
         let newWord = ""
         for (let i = 0; i < value.length; i++) {
             let letter = value[i];
            let index = alphabit.indexOf(letter)

             if (letter === " " || letter === "." || letter === "," || letter === ",") {
                 newWord += " "
                 continue;
             } else if (letter === "ة") {
                 newWord += "ث";
                 continue;
             }
            for (let y = 0; y < numbers.length; y++) {
                 if (letter == numbers[y]) {
                     newWord += numbers[y];
                     continue;
                 }
             }

             if (value.includes("الله") || value.includes("لله")) {
                 newWord = "الله اكبر ";
                 continue
             }

             if (index == -1) {
                 reselt.value = "لم يتم ايجاد هذا النص ضمن قاعدةالبيانات"
                 return
            }
             if (letter === "!") {
                 newWord += "!"
                 continue
             }
            if (letter === "?" || letter === "?") {
                 newWord += "?"
                 continue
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
             copierBtn.style.background = "#00FF00"
            hide = setTimeout(function () {
                 copierBtn.innerText = "النسخ"
                 copierBtn.style.background = "var(---btns)"
            }, 2000)
         }, 50);
     } catch (err) {
         toastTimer = setTimeout(function () {
             copierBtn.innerText = "لم يتم النسخ";
             copierBtn.style.background = "red"

             hide = setTimeout(function () {
                 copierBtn.innerText = "النسخ"
                 copierBtn.style.background = "var(---btns)"
             }, 1000)         }, 500);
     }
 }
