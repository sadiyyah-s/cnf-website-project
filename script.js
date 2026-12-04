var accord = document.getElementsByClassName('accordian');
var lastOpened = [];

function updateBackground() {

    document.querySelector('.Centraliser').classList.remove(
        'colour-1', 'colour-2', 'colour-3'
    );

    document.body.classList.remove(
        'colour-1', 'colour-2', 'colour-3'
    );

    if (lastOpened.length > 0) {

        let latest = lastOpened[lastOpened.length - 1];
        let colour = `colour-${(latest % 3) + 1}`;

        document.querySelector('.Centraliser').classList.add(colour);
        document.body.classList.add(colour);
    }
}

for (let i = 0; i < accord.length; i++) {

    accord[i].addEventListener('click', function() {

        this.classList.toggle('active');

        // Find the information panel inside the same accordion item.
        var Info = this.parentElement.querySelector('.Info');
        Info.classList.toggle('active');

        this.setAttribute(
            'aria-expanded',
            this.classList.contains('active')
        );

        lastOpened = lastOpened.filter(index => index !== i);

        if (this.classList.contains('active')) {
            lastOpened.push(i);
        }

        updateBackground();
    });
}

// Close all accordion sections.
document.querySelectorAll(".closeAll").forEach(function (button) {

    button.addEventListener("click", function () {

        for (let i = 0; i < accord.length; i++) {

            accord[i].classList.remove('active');

            accord[i].setAttribute('aria-expanded', 'false');

            var Info = accord[i].parentElement.querySelector('.Info');

            Info.classList.remove('active');
        }

        lastOpened = [];

        updateBackground();
    });
});


async function askAI(message) {
  try {
    const response = await fetch(
      "https://groq-api.jackstermcleod.workers.dev/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message
        })
      }
    );

    const data = await response.json();
      
    if (!response.ok) {
      throw new Error(data.error || "AI request failed");
    }

    document.getElementById('response').textContent= data.response
      
    return data.response;

  } catch (error) {
    console.error("AI Error:", error);
    return "Sorry, something went wrong connecting to the AI.";
  }
}
