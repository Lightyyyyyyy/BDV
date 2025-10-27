const mainTextToType = 
`Many Many happy returns of the day! 🎉 Happy Birthday Jyotsna ya fir me kahu yumie
May this year bring you closer to your dreams, fill your life with sunshine, ☀️
Rainbow, love, laughter! 😂 and unforgettable moments.......
ye sab to sab bolte he, ye bool ke bore nai karunge
firr bhi ek line hindi me `;

// The Hindi lines are now combined into a single string with newlines (\n)
// to make the sequential typing simpler.
const hindiTextToType = 
`जिस तरह चाँद अँधेरे को ज्योत्स्ना से सँवार दे,\nउसी तरह तू अपने नाम को साबित करते हुए\nहर मुश्किल को रोशनी में ढाल दे।`;

const typingSpeed = 75; 
const delayBetweenSections = 1500; // 1.5 second pause

const mainTargetElement = document.getElementById('typewriter-text');
const hindiTargetElement = document.getElementById('hindi-text');

let currentText = mainTextToType;
let targetElement = mainTargetElement;
let charIndex = 0;
let phase = 1; // 1 for main text, 2 for hindi text

function typeWriter() {
    if (charIndex < currentText.length) {
        // Typing characters
        targetElement.textContent += currentText.charAt(charIndex);
        charIndex++;
        
        // Continue typing
        setTimeout(typeWriter, typingSpeed);
    } else {
        // Text is finished
        targetElement.style.borderRight = 'none'; // Remove cursor

        if (phase === 1) {
            // Finished main text, switch to Hindi text after a delay
            phase = 2;
            currentText = hindiTextToType;
            targetElement = hindiTargetElement;
            targetElement.style.opacity = 1; // Make Hindi container visible
            charIndex = 0; // Reset index for new text
            
            // Start Hindi typing after delay
            setTimeout(() => {
                targetElement.style.borderRight = '.15em solid white'; // Show cursor for Hindi
                typeWriter();
            }, delayBetweenSections);

        } else if (phase === 2) {
            // Finished Hindi text, sequence is complete
            return;
        }
    }
}

// Start the animation when the page loads
window.onload = typeWriter;