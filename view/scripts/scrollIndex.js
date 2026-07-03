document.addEventListener("DOMContentLoaded", () => {
   
    const observerOptions = {
        root: null, 
        rootMargin: "0px",
        threshold: 0.15 
    };

   
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
             
                entry.target.classList.add("show-scroll");
               
                observer.unobserve(entry.target);
            }
        });
    };


    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const elementsToAnimate = document.querySelectorAll(".hidden-scroll");
    
  
    elementsToAnimate.forEach(el => observer.observe(el));
});