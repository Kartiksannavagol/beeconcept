window.addEventListener("load", () => {

  setTimeout(() => {

    const filterButtons = document.querySelectorAll(".works-filters span");
    const workCards = document.querySelectorAll(".work-card");

    if (!filterButtons.length || !workCards.length) return;

    filterButtons.forEach(button => {

      button.addEventListener("click", () => {

        // ACTIVE BUTTON
        filterButtons.forEach(btn => {
          btn.classList.remove("active");
        });

        button.classList.add("active");

        // FILTER VALUE
        const filter = button.dataset.filter;

        // SHOW/HIDE CARDS
        workCards.forEach(card => {

          const categories = card.dataset.category;

          if (filter === "all") {

            card.style.display = "block";

          } else if (categories.includes(filter)) {

            card.style.display = "block";

          } else {

            card.style.display = "none";

          }

        });

      });

    });

  }, 500);

});