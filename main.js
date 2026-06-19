const accordionHeaders = document.querySelectorAll(".accordion-header");
const accordionContents = document.querySelectorAll(".accordion-content");

accordionHeaders.forEach(header => { 
    header.addEventListener('click', () => {
    const accodionItem = header.parentElement;
    const accodionContent = accodionItem.querySelector('.accordion-content');

    accodionContent.forEach(content => {
        if (content !== accodionContent) {
            content.classList.remove("active");
            content.style.maxHeight = "0px";
        }
    });

    accordionContent.classList.toggle("active");

    if (accordionContent.classList.contains("active")) {
        accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
    } else {
        accordionContent.style.maxHeight = "0px";
    }
    });
});