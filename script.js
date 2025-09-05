function showPage(pageId) {
  const pages = document.querySelectorAll(".page")
  pages.forEach((page) => {
    page.classList.remove("active")
  })

  document.getElementById(pageId).classList.add("active")
}

function checkAnswer(questionName, correctAnswer) {
  const selectedAnswer = document.querySelector(`input[name="${questionName}"]:checked`)

  if (!selectedAnswer) {
    alert("Please select an answer!")
    return
  }

  if (selectedAnswer.value === correctAnswer) {
    alert("Correct!")
  } else {
    alert("Try Again!")
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const radioButtons = document.querySelectorAll('input[type="radio"]')

  radioButtons.forEach((radio) => {
    radio.addEventListener("change", function () {
      this.parentElement.style.backgroundColor = "#f3f4f6"
      setTimeout(() => {
        this.parentElement.style.backgroundColor = ""
      }, 200)
    })
  })
})
