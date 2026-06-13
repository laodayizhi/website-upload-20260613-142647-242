(function () {
    const toggle = document.querySelector("[data-menu-toggle]");
    const panel = document.querySelector("[data-mobile-panel]");

    if (toggle && panel) {
        toggle.addEventListener("click", function () {
            panel.classList.toggle("is-open");
            toggle.textContent = panel.classList.contains("is-open") ? "×" : "☰";
        });
    }

    const hero = document.querySelector("[data-hero-slider]");

    if (hero) {
        const slides = Array.from(hero.querySelectorAll("[data-hero-slide]"));
        const dots = Array.from(hero.querySelectorAll("[data-slide-target]"));
        let index = 0;
        let timer = null;

        const show = function (next) {
            index = (next + slides.length) % slides.length;
            slides.forEach(function (slide, i) {
                slide.classList.toggle("is-active", i === index);
            });
            dots.forEach(function (dot, i) {
                dot.classList.toggle("is-active", i === index);
            });
        };

        const start = function () {
            timer = window.setInterval(function () {
                show(index + 1);
            }, 5200);
        };

        dots.forEach(function (dot) {
            dot.addEventListener("click", function () {
                window.clearInterval(timer);
                show(Number(dot.getAttribute("data-slide-target")) || 0);
                start();
            });
        });

        if (slides.length > 1) {
            start();
        }
    }

    document.querySelectorAll("[data-filter-scope]").forEach(function (scope) {
        const input = scope.querySelector("[data-local-filter]");
        const cards = Array.from(scope.querySelectorAll(".movie-card"));
        const buttons = Array.from(scope.querySelectorAll("[data-filter-tag]"));
        let activeTag = "all";

        const apply = function () {
            const query = input ? input.value.trim().toLowerCase() : "";
            cards.forEach(function (card) {
                const haystack = [
                    card.getAttribute("data-title") || "",
                    card.getAttribute("data-genre") || "",
                    card.getAttribute("data-tags") || "",
                    card.getAttribute("data-year") || "",
                    card.getAttribute("data-region") || ""
                ].join(" ").toLowerCase();
                const matchesQuery = !query || haystack.indexOf(query) !== -1;
                const matchesTag = activeTag === "all" || haystack.indexOf(activeTag.toLowerCase()) !== -1;
                card.classList.toggle("is-filtered-out", !(matchesQuery && matchesTag));
            });
        };

        if (input) {
            input.addEventListener("input", apply);
        }

        buttons.forEach(function (button) {
            button.addEventListener("click", function () {
                activeTag = button.getAttribute("data-filter-tag") || "all";
                buttons.forEach(function (item) {
                    item.classList.toggle("is-active", item === button);
                });
                apply();
            });
        });
    });
})();
