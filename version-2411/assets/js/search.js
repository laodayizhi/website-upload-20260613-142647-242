(function () {
    const params = new URLSearchParams(window.location.search);
    const query = (params.get("q") || "").trim();
    const input = document.querySelector("[data-search-input]");
    const title = document.querySelector("[data-search-title]");
    const results = document.querySelector("[data-search-results]");
    const data = window.SEARCH_MOVIES || [];

    if (input) {
        input.value = query;
    }

    if (!results) {
        return;
    }

    const normalize = function (value) {
        return String(value || "").toLowerCase();
    };

    const escapeHtml = function (value) {
        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    };

    const renderCard = function (movie) {
        const titleText = escapeHtml(movie.title);
        const lineText = escapeHtml(movie.line);
        const typeText = escapeHtml(movie.type);
        const durationText = escapeHtml(movie.duration);
        const yearText = escapeHtml(movie.year);
        const regionText = escapeHtml(movie.region);
        const categoryText = escapeHtml(movie.category);
        const href = escapeHtml(movie.href);
        const cover = escapeHtml(movie.cover);

        return [
            '<article class="movie-card">',
            '    <a class="poster" href="' + href + '">',
            '        <img src="' + cover + '" alt="' + titleText + '" loading="lazy">',
            '        <span class="type-badge">' + typeText + '</span>',
            '        <span class="duration-badge">' + durationText + '</span>',
            '    </a>',
            '    <div class="movie-meta">',
            '        <a class="movie-title" href="' + href + '">' + titleText + '</a>',
            '        <p class="movie-line">' + lineText + '</p>',
            '        <div class="movie-info">',
            '            <span>' + yearText + '</span>',
            '            <span>' + regionText + '</span>',
            '            <span>' + categoryText + '</span>',
            '        </div>',
            '    </div>',
            '</article>'
        ].join("\n");
    };

    if (!query) {
        if (title) {
            title.textContent = "热门推荐";
        }
        results.innerHTML = data.slice(0, 24).map(renderCard).join("\n");
        return;
    }

    const words = normalize(query).split(/\s+/).filter(Boolean);
    const matched = data.filter(function (movie) {
        const haystack = normalize([movie.title, movie.line, movie.genre, movie.tags, movie.year, movie.region, movie.category].join(" "));
        return words.every(function (word) {
            return haystack.indexOf(word) !== -1;
        });
    }).slice(0, 96);

    if (title) {
        title.textContent = matched.length ? "与“" + query + "”相关的影片" : "没有找到相关影片";
    }

    results.innerHTML = matched.length ? matched.map(renderCard).join("\n") : '<p class="lead-text">换一个关键词试试。</p>';
})();
