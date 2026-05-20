function turnblue(element){
    element.style.backgroundColor = "blue"
    element.style.color = "black"
}
document.addEventListener("DOMContentLoaded", () => {
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const faqItem = question.parentElement;
            const faqAnswer = faqItem.querySelector(".faq-answer");

            
            const isActive = faqItem.classList.contains("active");

            document.querySelectorAll(".faq-item").forEach(item => {
                item.classList.remove("active");
                item.querySelector(".faq-answer").style.maxHeight = null;
            });

            
            if (!isActive) {
                faqItem.classList.add("active");
                
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
            } else {
                faqItem.classList.remove("active");
                faqAnswer.style.maxHeight = null;
            }
        });
    });
});