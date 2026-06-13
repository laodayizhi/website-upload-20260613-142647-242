(function () {
  function ready(callback) {
    if (document.readyState !== "loading") {
      callback();
    } else {
      document.addEventListener("DOMContentLoaded", callback);
    }
  }

  function initHero() {
    const hero = document.querySelector("[data-hero]");
    if (!hero) {
      return;
    }

    const slides = Array.from(hero.querySelectorAll(".hero-slide"));
    const dots = Array.from(hero.querySelectorAll(".hero-dot"));
    let current = 0;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === current);
      });
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === current);
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => show(index));
    });

    if (slides.length > 1) {
      setInterval(() => show(current + 1), 5200);
    }
  }

  function initCardFilters() {
    const blocks = document.querySelectorAll("[data-filter-scope]");
    blocks.forEach((scope) => {
      const keywordInput = scope.querySelector("[data-card-search]");
      const genreSelect = scope.querySelector("[data-genre-filter]");
      const yearSelect = scope.querySelector("[data-year-filter]");
      const regionSelect = scope.querySelector("[data-region-filter]");
      const cards = Array.from(scope.querySelectorAll(".movie-card"));
      const emptyState = scope.querySelector(".empty-state");

      function apply() {
        const keyword = (keywordInput && keywordInput.value ? keywordInput.value : "").trim().toLowerCase();
        const genre = genreSelect ? genreSelect.value : "";
        const year = yearSelect ? yearSelect.value : "";
        const region = regionSelect ? regionSelect.value : "";
        let visibleCount = 0;

        cards.forEach((card) => {
          const searchText = (card.dataset.search || "").toLowerCase();
          const cardGenre = card.dataset.genre || "";
          const cardYear = card.dataset.year || "";
          const cardRegion = card.dataset.region || "";
          const matchesKeyword = !keyword || searchText.includes(keyword);
          const matchesGenre = !genre || cardGenre.includes(genre);
          const matchesYear = !year || cardYear === year;
          const matchesRegion = !region || cardRegion.includes(region);
          const visible = matchesKeyword && matchesGenre && matchesYear && matchesRegion;
          card.style.display = visible ? "" : "none";
          if (visible) {
            visibleCount += 1;
          }
        });

        if (emptyState) {
          emptyState.style.display = visibleCount ? "none" : "block";
        }
      }

      [keywordInput, genreSelect, yearSelect, regionSelect].forEach((control) => {
        if (control) {
          control.addEventListener("input", apply);
          control.addEventListener("change", apply);
        }
      });
    });
  }

  function initSearchPage() {
    const root = document.querySelector("[data-search-page]");
    if (!root || !window.MOVIE_SEARCH_INDEX) {
      return;
    }

    const form = document.querySelector("[data-search-form]");
    const input = document.querySelector("[data-search-input]");
    const results = document.querySelector("[data-search-results]");
    const emptyState = document.querySelector("[data-search-empty]");

    if (!form || !input || !results) {
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q") || "";
    input.value = initialQuery;

    function render(query) {
      const clean = query.trim().toLowerCase();
      const matched = window.MOVIE_SEARCH_INDEX.filter((movie) => {
        if (!clean) {
          return movie.id <= 80;
        }
        return movie.search.includes(clean);
      }).slice(0, 200);

      results.innerHTML = matched.map((movie) => {
        return [
          '<article class="movie-card" data-search="' + escapeHtml(movie.search) + '">',
          '  <a class="poster-link" href="' + movie.url + '">',
          '    <span class="card-badge">NO.' + movie.id + '</span>',
          '    <img src="' + movie.image + '" alt="' + escapeHtml(movie.title) + '" loading="lazy">',
          '    <span class="card-type">' + escapeHtml(movie.type) + '</span>',
          '  </a>',
          '  <div class="movie-body">',
          '    <a class="movie-title" href="' + movie.url + '">' + escapeHtml(movie.title) + '</a>',
          '    <p class="movie-line">' + escapeHtml(movie.oneLine) + '</p>',
          '    <div class="movie-meta"><span>' + escapeHtml(movie.year) + '</span><span>' + escapeHtml(movie.region) + '</span></div>',
          '  </div>',
          '</article>'
        ].join("\n");
      }).join("\n");

      if (emptyState) {
        emptyState.style.display = matched.length ? "none" : "block";
      }
    }

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = input.value.trim();
      const url = query ? "search.html?q=" + encodeURIComponent(query) : "search.html";
      window.history.replaceState({}, "", url);
      render(query);
    });

    input.addEventListener("input", () => render(input.value));
    render(initialQuery);
  }

  ready(function () {
    initHero();
    initCardFilters();
    initSearchPage();
  });
})();
