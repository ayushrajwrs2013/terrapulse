document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        links.classList.remove("open");
      }
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  const bars = document.querySelectorAll(".bar-fill");
  if ("IntersectionObserver" in window) {
    const barObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.width;
            barObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach(function (bar) {
      barObserver.observe(bar);
    });
  }

  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          const duration = 1400;
          const start = performance.now();

          function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          }
          requestAnimationFrame(step);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (counter) {
      countObserver.observe(counter);
    });
  }

  const quiz = document.querySelector("#quiz-question");
  if (quiz) {
    const questions = [
      {
        prompt: "Which source turns sunlight directly into electricity?",
        options: ["Wind power", "Solar photovoltaic cells", "Geothermal energy", "Hydropower"],
        answer: 1,
        success: "Correct! Solar cells convert sunlight directly into electricity."
      },
      {
        prompt: "Which gas is the main driver of human-caused climate change?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"],
        answer: 2,
        success: "Correct! Carbon dioxide from burning fossil fuels is the largest contributor."
      },
      {
        prompt: "What does the '3 R's' of waste management stand for?",
        options: ["Reduce, Reuse, Recycle", "Read, Rest, Repeat", "Refill, Rebuild, Rely", "Ration, Reuse, Return"],
        answer: 0,
        success: "Correct! Reduce first, then reuse, then recycle."
      }
    ];

    const prompt = document.querySelector("#quiz-prompt");
    const feedback = document.querySelector("#quiz-feedback");
    const next = document.querySelector("#quiz-next");
    let current = 0;

    function renderQuestion() {
      const item = questions[current];
      prompt.textContent = item.prompt;
      quiz.innerHTML = "";
      item.options.forEach(function (text, index) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-option";
        button.textContent = String.fromCharCode(65 + index) + ". " + text;
        button.addEventListener("click", function () {
          quiz.querySelectorAll(".quiz-option").forEach(function (o) {
            o.classList.remove("correct", "wrong");
          });
          button.classList.add(index === item.answer ? "correct" : "wrong");
          feedback.textContent = index === item.answer ? item.success : "Not quite. Try again!";
        });
        quiz.appendChild(button);
      });
      feedback.textContent = "";
    }

    next.addEventListener("click", function () {
      current = (current + 1) % questions.length;
      renderQuestion();
    });

    renderQuestion();
  }

  const form = document.querySelector("#newsletter-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = form.querySelector("input[type=email]").value.trim();
      const note = document.querySelector("#form-note");
      note.textContent = email
        ? "Thank you! You are on the green list."
        : "Please enter a valid email address.";
      if (email) form.reset();
    });
  }

  const countdown = document.querySelector("#countdown");
  if (countdown) {
    const target = new Date(new Date().getFullYear(), 3, 22);
    if (target < new Date()) target.setFullYear(target.getFullYear() + 1);
    const fields = countdown.querySelectorAll("[data-unit]");

    function updateCountdown() {
      const remaining = Math.max(0, target - new Date());
      const seconds = Math.floor(remaining / 1000);
      const values = {
        days: Math.floor(seconds / 86400),
        hours: Math.floor((seconds % 86400) / 3600),
        minutes: Math.floor((seconds % 3600) / 60),
        seconds: seconds % 60
      };
      fields.forEach(function (field) {
        field.textContent = String(values[field.dataset.unit]).padStart(2, "0");
      });
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  const board = document.querySelector("#quest-board");
  if (board) {
    const cols = 14;
    const rows = 9;
    const zones = [
      {
        x: 2, y: 2, label: "Solar Field", sub: "Zone 01 / Renewable power",
        text: "Rows of photovoltaic panels absorb sunlight and convert it directly into electricity. Solar power is silent, scalable and can be installed on rooftops as well as open land.",
        fact: "One square metre of roof can receive more solar energy in a day than a typical household uses for lighting.",
        link: "green-energy.html"
      },
      {
        x: 11, y: 2, label: "Wind Ridge", sub: "Zone 02 / Renewable power",
        text: "Turbines on the ridge capture the kinetic energy of moving air. The rotor spins a generator, producing electricity without burning any fuel.",
        fact: "Wind farms can generate power both day and night whenever the wind is strong enough.",
        link: "green-energy.html"
      },
      {
        x: 2, y: 7, label: "Ancient Forest", sub: "Zone 03 / Conservation",
        text: "Forests absorb carbon dioxide, cool the air, hold soil in place and provide a home for countless species. Protecting them is as important as planting new trees.",
        fact: "A mature tree can absorb around 20 kilograms of carbon dioxide each year.",
        link: "conservation.html"
      },
      {
        x: 6, y: 4, label: "River Bridge", sub: "Zone 04 / Water power",
        text: "The river is a natural source of hydropower. Flowing water spins turbines to make electricity, and the bridge is the only safe crossing to the eastern side of the map.",
        fact: "Hydropower has supplied electricity to cities for more than a century.",
        link: "green-energy.html"
      },
      {
        x: 11, y: 7, label: "Recycle Hub", sub: "Zone 05 / Waste management",
        text: "At the recycling hub, paper, glass, metal and plastic are sorted and sent back into use. Organic waste is composted instead of being dumped in a landfill.",
        fact: "Reducing what we buy is always better than recycling it later.",
        link: "conservation.html"
      },
      {
        x: 9, y: 5, label: "Innovation Lab", sub: "Zone 06 / Future technology",
        text: "Researchers here design batteries, smart grids and green hydrogen systems that store clean energy and balance supply when the sun is not shining or the wind is calm.",
        fact: "Green hydrogen is made by splitting water using renewable electricity.",
        link: "green-energy.html"
      }
    ];

    const mountains = [[1, 1], [2, 1], [1, 2], [12, 5], [12, 6], [4, 6]];
    const blocked = new Set(mountains.map(function (p) { return p[0] + "," + p[1]; }));
    for (let y = 0; y < rows; y += 1) {
      if (y !== 4) blocked.add("6," + y);
    }

    const movesEl = document.querySelector("#hud-moves");
    const foundEl = document.querySelector("#hud-found");
    const titleEl = document.querySelector("#quest-title");
    const subEl = document.querySelector("#quest-sub");
    const textEl = document.querySelector("#quest-text");
    const factEl = document.querySelector("#quest-fact");
    const linkEl = document.querySelector("#quest-link");
    const barEl = document.querySelector("#quest-progress-bar");
    const logEl = document.querySelector("#quest-log");
    const resetBtn = document.querySelector("#quest-reset");

    let player = { x: 0, y: 4 };
    let moves = 0;
    let walking = false;
    let walkTimer = null;
    const discovered = new Set();
    const markers = new Map();

    function tileSize() {
      return board.clientWidth / cols || 46;
    }

    function render() {
      const size = tileSize();
      playerEl.style.transform = "translate(" + player.x * size + "px," + player.y * size + "px)";
      movesEl.textContent = moves;
      foundEl.textContent = discovered.size + " / " + zones.length;
      barEl.style.width = (discovered.size / zones.length) * 100 + "%";
    }

    function buildLog() {
      logEl.innerHTML = "";
      zones.forEach(function (zone) {
        const item = document.createElement("li");
        const done = discovered.has(zone.label);
        item.textContent = (done ? "FOUND   " : "LOCKED   ") + zone.label;
        if (done) item.classList.add("done");
        logEl.appendChild(item);
      });
    }

    function showZone(zone) {
      titleEl.textContent = zone.label;
      subEl.textContent = zone.sub;
      textEl.textContent = zone.text;
      factEl.textContent = "DID YOU KNOW: " + zone.fact;
      factEl.hidden = false;
      linkEl.href = zone.link;
      linkEl.hidden = false;
      buildLog();
    }

    function checkZone() {
      const zone = zones.find(function (item) { return item.x === player.x && item.y === player.y; });
      if (!zone) return;
      if (!discovered.has(zone.label)) {
        discovered.add(zone.label);
        const marker = markers.get(zone.label);
        if (marker) marker.classList.add("found");
      }
      showZone(zone);
      render();
    }

    function stopWalk() {
      walking = false;
      if (walkTimer) {
        clearTimeout(walkTimer);
        walkTimer = null;
      }
    }

    function stepTo(x, y) {
      if (x < 0 || y < 0 || x >= cols || y >= rows) return;
      if (blocked.has(x + "," + y)) return;
      stopWalk();
      player = { x: x, y: y };
      moves += 1;
      render();
      checkZone();
    }

    function findPath(tx, ty) {
      const startKey = player.x + "," + player.y;
      const goalKey = tx + "," + ty;
      if (blocked.has(goalKey) || goalKey === startKey) return [];
      const queue = [[player.x, player.y]];
      const seen = new Set([startKey]);
      const previous = new Map();
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

      while (queue.length) {
        const current = queue.shift();
        const currentKey = current[0] + "," + current[1];
        for (let i = 0; i < dirs.length; i += 1) {
          const nx = current[0] + dirs[i][0];
          const ny = current[1] + dirs[i][1];
          const nextKey = nx + "," + ny;
          if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
          if (blocked.has(nextKey) || seen.has(nextKey)) continue;
          seen.add(nextKey);
          previous.set(nextKey, currentKey);
          if (nextKey === goalKey) {
            const path = [];
            let step = goalKey;
            while (step !== startKey) {
              const parts = step.split(",").map(Number);
              path.unshift([parts[0], parts[1]]);
              step = previous.get(step);
            }
            return path;
          }
          queue.push([nx, ny]);
        }
      }
      return [];
    }

    function walk(path) {
      stopWalk();
      walking = true;
      function nextStep() {
        if (!walking || !path.length) {
          walking = false;
          return;
        }
        const point = path.shift();
        player = { x: point[0], y: point[1] };
        moves += 1;
        render();
        checkZone();
        walkTimer = setTimeout(nextStep, 110);
      }
      nextStep();
    }

    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const tile = document.createElement("div");
        let terrain = (x + y) % 2 === 0 ? "alt" : "";
        if (x === 6) terrain = y === 4 ? "bridge" : "water";
        else if (blocked.has(x + "," + y)) terrain = "mountain";
        tile.className = "quest-tile " + terrain;
        tile.style.left = x * 100 / cols + "%";
        tile.style.top = y * 100 / rows + "%";
        tile.style.width = 100 / cols + "%";
        tile.style.height = 100 / rows + "%";
        board.appendChild(tile);
      }
    }

    zones.forEach(function (zone) {
      const marker = document.createElement("div");
      marker.className = "quest-marker";
      marker.style.left = zone.x * 100 / cols + "%";
      marker.style.top = zone.y * 100 / rows + "%";
      marker.style.width = 100 / cols + "%";
      marker.style.height = 100 / rows + "%";
      marker.innerHTML = '<span class="quest-marker-dot"></span><span class="quest-marker-label">' + zone.label + "</span>";
      markers.set(zone.label, marker);
      board.appendChild(marker);
    });

    const playerEl = document.createElement("div");
    playerEl.className = "player-avatar";
    playerEl.innerHTML = '<span class="player-body"></span>';
    playerEl.style.width = 100 / cols + "%";
    playerEl.style.height = 100 / rows + "%";
    board.appendChild(playerEl);

    const keys = {
      ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
      a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1]
    };

    document.addEventListener("keydown", function (event) {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const direction = keys[key];
      if (!direction) return;
      event.preventDefault();
      stepTo(player.x + direction[0], player.y + direction[1]);
    });

    document.querySelectorAll(".dpad button").forEach(function (button) {
      const direction = keys[button.dataset.dir === "up" ? "ArrowUp" : button.dataset.dir === "down" ? "ArrowDown" : button.dataset.dir === "left" ? "ArrowLeft" : "ArrowRight"];
      button.addEventListener("click", function () {
        stepTo(player.x + direction[0], player.y + direction[1]);
      });
    });

    board.addEventListener("click", function (event) {
      const rect = board.getBoundingClientRect();
      const x = Math.floor((event.clientX - rect.left) / rect.width * cols);
      const y = Math.floor((event.clientY - rect.top) / rect.height * rows);
      const path = findPath(x, y);
      if (path.length) walk(path);
    });

    resetBtn.addEventListener("click", function () {
      stopWalk();
      player = { x: 0, y: 4 };
      moves = 0;
      discovered.clear();
      markers.forEach(function (marker) { marker.classList.remove("found"); });
      titleEl.textContent = "Ready, explorer?";
      subEl.textContent = "Base camp · Start here";
      textEl.textContent = "Six discovery points are hidden across the map. Walk onto a glowing marker to read about clean energy and conservation, then follow the link to explore the full research.";
      factEl.hidden = true;
      linkEl.hidden = true;
      buildLog();
      render();
    });

    window.addEventListener("resize", render);
    buildLog();
    render();
  }

  const API_BASE = window.TERRAPULSE_API_BASE || "";

  async function apiRequest(paths, options) {
    let lastError;
    for (const path of paths) {
      try {
        const response = await fetch(API_BASE + path, options);
        const type = response.headers.get("content-type") || "";
        let data = null;
        if (type.includes("application/json")) {
          data = await response.json();
        }
        if (!response.ok) {
          const err = new Error((data && data.message) || ("Request failed: " + response.status));
          err.status = response.status;
          err.data = data;
          lastError = err;
          // for auth errors, don't try fallback path
          if (response.status === 401) throw err;
          continue;
        }
        if (!data) {
          lastError = new Error("Unexpected response from " + path);
          continue;
        }
        return data;
      } catch (error) {
        lastError = error;
        if (error && error.status === 401) throw error;
      }
    }
    throw lastError || new Error("No API available");
  }

  const surveyForm = document.querySelector("#survey-form");
  if (surveyForm) {
    const status = document.querySelector("#survey-status");
    surveyForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      status.textContent = "Saving your response...";
      const fields = ["energy_source", "transport", "waste_segregation", "water_saving", "solar_interest"];
      const payload = {
        name: surveyForm.querySelector("#student-name").value.trim(),
        age: surveyForm.querySelector("#student-age").value.trim()
      };
      fields.forEach(function (field) {
        const chosen = surveyForm.querySelector('input[name="' + field + '"]:checked');
        payload[field] = chosen ? chosen.value : "";
      });
      payload.habit = surveyForm.querySelector("#habit").value.trim();

      try {
        const result = await apiRequest([API_BASE + "/api/survey.php", API_BASE + "/api/survey"], {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        status.textContent = result.ok
          ? "Thank you! Your response has been saved anonymously."
          : result.message;
        if (result.ok) surveyForm.reset();
      } catch (error) {
        status.textContent = "Could not save. Please check the survey setup and try again.";
      }
    });
  }

  const responsesBody = document.querySelector("#responses-body");
  if (responsesBody) {
    const countEl = document.querySelector("#response-count");
    const refreshBtn = document.querySelector("#responses-refresh");
    const loginForm = document.querySelector("#responses-login");
    const passwordInput = document.querySelector("#responses-password");
    const loginStatus = document.querySelector("#responses-login-status");
    const panel = document.querySelector("#responses-panel");
    const logoutBtn = document.querySelector("#responses-logout");

    function getPassword() {
      return sessionStorage.getItem("survey_access_password") || "";
    }
    function setPassword(value) {
      if (value) sessionStorage.setItem("survey_access_password", value);
      else sessionStorage.removeItem("survey_access_password");
    }
    function showPanel(show) {
      if (panel) panel.hidden = !show;
      if (loginForm) loginForm.hidden = show;
    }

    async function loadResponses() {
      const pw = getPassword();
      if (!pw) {
        showPanel(false);
        countEl.textContent = "Enter password to view responses.";
        return;
      }
      countEl.textContent = "Loading responses...";
      try {
        const rows = await apiRequest([API_BASE + "/api/responses.php?password=" + encodeURIComponent(pw), API_BASE + "/api/responses"], {
          headers: { "X-Access-Password": pw }
        });
        showPanel(true);
        responsesBody.innerHTML = "";
        countEl.textContent = rows.length + " response" + (rows.length === 1 ? "" : "s") + " saved.";
        if (!rows.length) {
          responsesBody.innerHTML = '<tr><td colspan="8">No responses yet.</td></tr>';
          return;
        }
        rows.forEach(function (row) {
          const tr = document.createElement("tr");
          [row.name, row.age, row.energy_source, row.transport, row.waste_segregation, row.water_saving, row.solar_interest, row.habit || "-"].forEach(function (value) {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
          });
          responsesBody.appendChild(tr);
        });
      } catch (error) {
        if (error && error.status === 401) {
          setPassword("");
          showPanel(false);
          countEl.textContent = "Wrong password. Try again.";
          if (loginStatus) loginStatus.textContent = "Wrong password.";
        } else {
          countEl.textContent = "Could not load responses. Please check the server/connection.";
        }
      }
    }

    if (loginForm) {
      loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const pw = passwordInput.value.trim();
        if (!pw) return;
        loginStatus.textContent = "Checking password...";
        try {
          await apiRequest([API_BASE + "/api/login.php", API_BASE + "/api/login"], {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password: pw })
          });
          setPassword(pw);
          loginStatus.textContent = "";
          passwordInput.value = "";
          loadResponses();
        } catch (error) {
          loginStatus.textContent = (error && error.status === 401) ? "Wrong password." : "Could not verify password.";
        }
      });
    }
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        setPassword("");
        responsesBody.innerHTML = '<tr><td colspan="8">Locked.</td></tr>';
        loadResponses();
      });
    }
    if (refreshBtn) refreshBtn.addEventListener("click", loadResponses);
    loadResponses();
  }
});
