$(function () {
  $("#year").text(new Date().getFullYear());

  var savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") {
    $("body").addClass("dark-theme");
  }

  function updateThemeButton() {
    var isDark = $("body").hasClass("dark-theme");
    $("#themeToggle")
      .attr("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme")
      .attr("title", isDark ? "Switch to light theme" : "Switch to dark theme")
      .html(isDark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>');
  }

  updateThemeButton();
  $("#themeToggle").on("click", function () {
    $("body").toggleClass("dark-theme");
    var theme = $("body").hasClass("dark-theme") ? "dark" : "light";
    localStorage.setItem("portfolio-theme", theme);
    updateThemeButton();
  });

  // Typing effect
  var words = ["Front-End Developer", "Web Designer", "Problem Solver"];
  var w = 0,
    c = 0,
    deleting = false;
  function type() {
    var word = words[w];
    $("#typed").text(word.substring(0, c));
    if (!deleting && c < word.length) {
      c++;
      setTimeout(type, 90);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1500);
    } else if (c > 0) {
      c--;
      setTimeout(type, 45);
    } else {
      deleting = false;
      w = (w + 1) % words.length;
      setTimeout(type, 300);
    }
  }
  type();

  // Navbar and active link on scroll
  $(window)
    .on("scroll", function () {
      var y = $(this).scrollTop();
      $("#nav").toggleClass("scrolled", y > 40);
      $("#topBtn").toggle(y > 400);
      $("section, header").each(function () {
        if (y + 120 >= $(this).offset().top) {
          $(".nav-link")
            .removeClass("active")
            .filter('[href="#' + this.id + '"]')
            .addClass("active");
        }
      });
    })
    .trigger("scroll");

  $("#topBtn").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  $(".nav-link").on("click", function () {
    $("#menu").collapse("hide");
  });

  // Scroll reveal + skill bars
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          $(e.target).addClass("show");
          if (e.target.id === "bars") {
            $(".skill").each(function () {
              $(this)
                .find(".fill")
                .css("width", $(this).data("level") + "%");
            });
          }
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  $(".reveal").each(function () {
    io.observe(this);
  });

  // Contact form: opens the visitor's email app with the message filled in
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var n = $("#name").val().trim(),
      m = $("#email").val().trim(),
      t = $("#message").val().trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m);
    if (!n || !ok || !t) {
      $("#formMsg")
        .css("color", "#b3261e")
        .text("Please fill in all fields with a valid email.");
      return;
    }
    var body = encodeURIComponent(t + "\n\nFrom: " + n + " (" + m + ")");
    window.location.href =
      "mailto:warishakamal2@gmail.com?subject=" +
      encodeURIComponent("Portfolio message from " + n) +
      "&body=" +
      body;
    $("#formMsg")
      .css("color", "#2e7d32")
      .text("Thank you! Your email app should open now.");
    this.reset();
  });
});
