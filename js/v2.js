const searchForm = document.querySelector('#search-form')
const searchFormInput = searchForm.querySelector('input') // <=>  document.querySelector('#search-form input')
const info = document.querySelector(".info");

// The speech recognition interface lives on the browser’s window object
// if none exists -> undefined
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

if (SpeechRecognition) {
    console.log('Your browser supports Speech Recognition.');   

    searchForm.insertAdjacentHTML('beforeend', `<button type="button"><i class="fas fa-microphone"></i></button>`)
    searchFormInput.style.paddingRight = "50px"

    const micBtn = searchForm.querySelector('button')
    const micIcon = micBtn.querySelector('i') //  <=> micBtn.firstElementChild

    const recognition = new SpeechRecognition()
    recognition.continous = true
    // by default it recognizes HTML lang attribute value
    // recognition.lang = "en-US";
    // recognition.lang = 'ml-IN'

    micBtn.addEventListener('click', () => {
        if (micIcon.classList.contains('fa-microphone')) {
            // Start Speech Recognition            
            recognition.start() //? First time you have to allow access to mic!
        } else {
            // Stop Speech Recognition            
            recognition.stop()
        }
    })

    recognition.addEventListener('start', () => { // <=> recognition.onstart = function() {...}
        // micIcon.classList.remove('fa-microphone')
        // micIcon.classList.add('fa-microphone-slash')
        
        searchFormInput.focus();
        console.log('\x1b[32mSpeech Recognition Active: Voice activated, SPEAK\x1b[0m');        
    })

    recognition.addEventListener('result', (event) => { // <=> recognition.onresult = function(event) {...}
        console.log(event.results);
        
        
        let currentResultIndex = event.resultIndex
        const transcript = event.results[currentResultIndex][0].transcript
        
        console.log(`\x1b[34m${transcript}\x1b[0m`);

        if (transcript.toLowerCase().trim() === "stop recording") {
            console.log('stop');
            recognition.stop()
        }
        else if (!searchFormInput.value) {
            console.log('value 1');
            searchFormInput.value = transcript            
        }
        else {
            console.log('enter');
            if (transcript.toLowerCase().trim() ==="go") {
                console.log('hiiiiiii');
                
                searchForm.submit()
            }
            else if (transcript.toLowerCase().trim() === "reset") {
                console.log('enter 2');
                searchFormInput.value = ''
            }
            else {
                console.log('enter 3');
                searchFormInput.value = transcript
            }
        }



        // setTimeout(() => {
        //     searchForm.submit()
        // }, 650)
    })

    // recognition.addEventListener('end', () => { // <=> recognition.onend = function() {...} - Fires when you stop talking
    //     // micIcon.classList.remove('fa-microphone-slash')
    //     // micIcon.classList.add('fa-microphone')   
    //     searchFormInput.focus();
    //     console.log('\x1b[31mSpeech Recognition Service Disconnected\x1b[0m');   
    //     console.log('\n\n');
        
    // })

    info.textContent = 'Voice Commands: "stop recording", "reset", "go"';

} else {
    console.log('Your browser does not support Speech Recognition.');    
    info.textContent = "Your Browser does not support Speech Recognition";
}