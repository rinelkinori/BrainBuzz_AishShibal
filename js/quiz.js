// BrainBuzz quiz. Each question: [question, correct answer, [wrong answers], explanation]
var TOPICS = {
  fundamentals: {
    name: "HTML Fundamentals",
    q: [
      [
        "What does HTML stand for?",
        "HyperText Markup Language",
        [
          "Hyper Tool Multi Language",
          "Home Tool Markup Language",
          "HyperText Making Logic",
        ],
        "HTML stands for HyperText Markup Language.",
      ],
      [
        "What is HTML mainly used for?",
        "Creating the structure and content of web pages",
        [
          "Storing data in a database",
          "Running code on a server",
          "Adding only colors to a page",
        ],
        "HTML builds the structure; CSS handles the styling.",
      ],
      [
        "Who proposed HTML in 1989?",
        "Tim Berners-Lee",
        ["Bill Gates", "Steve Jobs", "Mark Zuckerberg"],
        "Tim Berners-Lee proposed it while working at CERN.",
      ],
      [
        "At which organization was HTML developed in 1990?",
        "CERN",
        ["NASA", "MIT", "Microsoft"],
        "CERN is where Berners-Lee developed the first web technologies.",
      ],
      [
        'What does "HyperText" mean?',
        "Text that links to other text or pages",
        [
          "Very large text",
          "Text written in code only",
          "Text that cannot be edited",
        ],
        "HyperText uses links to connect pages.",
      ],
      [
        'What does "Markup" mean in HTML?',
        "Tags that tell the browser how to structure content",
        ["A way to mark homework", "A programming loop", "A style sheet"],
        "Markup is the set of tags around your content.",
      ],
      [
        "What is the purpose of <!DOCTYPE html>?",
        "It tells the browser the page is an HTML5 document",
        ["It adds a page title", "It creates a heading", "It links a CSS file"],
        "It is the first line of every HTML5 page.",
      ],
      [
        "What is the difference between the Internet and the World Wide Web?",
        "The Internet is the global network; the Web is a service of pages that runs on it",
        [
          "They are exactly the same thing",
          "The Web is the hardware; the Internet is the software",
          "The Internet only works in Chrome",
        ],
        "The Web runs on top of the Internet.",
      ],
      [
        "Which file extension is used for a web page?",
        ".html",
        [".txt", ".exe", ".docx"],
        "Web pages are saved as .html files.",
      ],
      [
        "Which program shows an HTML page to the user?",
        "A web browser",
        ["A compiler", "A spreadsheet", "A database"],
        "Browsers such as Chrome and Firefox read HTML and display it.",
      ],
    ],
  },
  tags: {
    name: "Tags & Elements",
    q: [
      [
        "Which tag is the root of an HTML page?",
        "<html>",
        ["<body>", "<head>", "<title>"],
        "Every other element sits inside <html>.",
      ],
      [
        "Which tag sets the text shown on the browser tab?",
        "<title>",
        ["<h1>", "<header>", "<meta>"],
        "<title> goes inside <head>.",
      ],
      [
        "Which tag holds the content people see on the page?",
        "<body>",
        ["<head>", "<html>", "<meta>"],
        "<body> contains text, images, links, and more.",
      ],
      [
        "Which heading is the largest by default?",
        "<h1>",
        ["<h6>", "<h3>", "<head>"],
        "<h1> is the biggest and most important heading.",
      ],
      [
        "Which tag creates a paragraph?",
        "<p>",
        ["<para>", "<pg>", "<text>"],
        "<p> wraps one paragraph of text.",
      ],
      [
        "Which tag makes a line break?",
        "<br>",
        ["<lb>", "<break>", "<hr>"],
        "<br> moves the text to the next line. <hr> draws a line.",
      ],
      [
        "Which tag creates a link?",
        "<a>",
        ["<link>", "<img>", "<href>"],
        "<a> with the href attribute makes a link.",
      ],
      [
        "Which attribute gives the file path of an image?",
        "src",
        ["alt", "href", "link"],
        '<img src="photo.jpg"> loads the image. alt is its backup text.',
      ],
      [
        "A complete HTML element is made of:",
        "An opening tag, content, and a closing tag",
        ["Only an opening tag", "Only the content", "A CSS rule"],
        "A tag is just one part. The element is the whole set.",
      ],
      [
        "What does the viewport meta tag do?",
        "Makes the page display properly on different screen sizes",
        ["Adds a page title", "Changes the font", "Blocks search engines"],
        "It is needed for responsive design on phones.",
      ],
    ],
  },
  forms: {
    name: "Forms & User Inputs",
    q: [
      [
        "Which tag creates a form?",
        "<form>",
        ["<input>", "<fieldset>", "<submit>"],
        "<form> wraps all the fields.",
      ],
      [
        "Which input type hides what the user types?",
        "password",
        ["text", "hidden-text", "secret"],
        'type="password" shows dots instead of letters.',
      ],
      [
        "How many options can a user pick in a radio button group?",
        "Only one",
        ["Two", "Any number", "None"],
        "Radio buttons with the same name allow one choice.",
      ],
      [
        "Which input lets the user select many options?",
        "Checkbox",
        ["Radio button", "Password field", "Submit button"],
        "Each checkbox can be ticked on its own.",
      ],
      [
        "Which tag creates a multi-line text box?",
        "<textarea>",
        ['<input type="line">', "<text>", "<multiline>"],
        "<textarea> is good for messages.",
      ],
      [
        "Which tag creates a drop-down list?",
        "<select>",
        ["<dropdown>", "<list>", "<option>"],
        "<select> holds the choices.",
      ],
      [
        "Which tag makes each choice inside a drop-down list?",
        "<option>",
        ["<item>", "<li>", "<choice>"],
        "Put one <option> per choice inside <select>.",
      ],
      [
        "Which creates a button that sends the form?",
        '<button type="submit">',
        ['<button type="reset">', '<input type="text">', "<label>"],
        "A submit button sends the form data.",
      ],
      [
        "How does a <label> connect to its input?",
        "The label's for matches the input's id",
        [
          "They must be next to each other",
          "Both use the same class",
          "Labels cannot connect to inputs",
        ],
        "Matching for and id lets users click the label to focus the field.",
      ],
      [
        "What does the required attribute do?",
        "The field must be filled before the form can be submitted",
        [
          "It makes the text bold",
          "It hides the field",
          "It limits the text to 5 letters",
        ],
        "The browser stops the submit if the field is empty.",
      ],
    ],
  },
};

$(function () {
  var TIME = 20,
    key = function (t) {
      return "brainbuzz_best_" + t;
    };
  var topic, qs, i, score, left, tick, locked, cur;
  var shuffle = function (a) {
    return a
      .map(function (v) {
        return [Math.random(), v];
      })
      .sort(function (x, y) {
        return x[0] - y[0];
      })
      .map(function (x) {
        return x[1];
      });
  };
  var show = function (id) {
    $("#pick,#play,#result").addClass("d-none");
    $(id).removeClass("d-none");
  };
  var getBest = function (t) {
    try {
      return localStorage.getItem(key(t));
    } catch (e) {
      return null;
    }
  };

  function showScores() {
    var html = "";
    Object.keys(TOPICS).forEach(function (t) {
      var b = getBest(t);
      html +=
        "<tr><td>" +
        TOPICS[t].name +
        "</td><td class='text-end fw-bold'>" +
        (b === null ? "Not played yet" : b + " / 10") +
        "</td></tr>";
    });
    $("#scores").html(html);
  }

  function start(t) {
    topic = t;
    qs = shuffle(TOPICS[t].q);
    i = 0;
    score = 0;
    $("#live").text(0);
    show("#play");
    load();
  }

  function load() {
    locked = false;
    cur = qs[i];
    $("#qnum").text(
      TOPICS[topic].name + " - Question " + (i + 1) + " of " + qs.length,
    );
    $("#bar").css("width", (i / qs.length) * 100 + "%");
    $("#qtext").text(cur[0]);
    $("#opts").empty();
    shuffle([cur[1]].concat(cur[2])).forEach(function (o, n) {
      $("<button type='button' class='btn opt'></button>")
        .text(n + 1 + ". " + o)
        .data("a", o)
        .appendTo("#opts");
    });
    $("#fb,#next").addClass("d-none");
    left = TIME;
    draw();
    clearInterval(tick);
    tick = setInterval(function () {
      left--;
      draw();
      if (left <= 0) answer(null);
    }, 1000);
  }

  function draw() {
    $("#time").text(left);
    $("#tbar").css("width", (left / TIME) * 100 + "%");
  }

  function answer(btn) {
    if (locked) return;
    locked = true;
    clearInterval(tick);
    var ok = btn && btn.data("a") === cur[1];
    $(".opt")
      .prop("disabled", true)
      .each(function () {
        if ($(this).data("a") === cur[1]) $(this).addClass("correct");
      });
    if (ok) {
      score++;
      $("#live").text(score);
    } else if (btn) {
      btn.addClass("wrong");
    }
    $("#fb")
      .removeClass("d-none alert-success alert-danger")
      .addClass(ok ? "alert-success" : "alert-danger")
      .text((ok ? "Correct! " : btn ? "Wrong. " : "Time is up. ") + cur[3]);
    $("#next")
      .text(i === qs.length - 1 ? "See my score" : "Next question")
      .removeClass("d-none")
      .focus();
  }

  function finish() {
    var b = getBest(topic),
      isNew = b === null || score > +b;
    if (isNew) {
      try {
        localStorage.setItem(key(topic), score);
      } catch (e) {}
    }
    $("#final").text(score + " / " + qs.length);
    $("#msg").text(
      score >= 9
        ? "Excellent work!"
        : score >= 6
          ? "Good job! Keep practicing."
          : "Keep going. Retry to improve.",
    );
    $("#bestnow").text(Math.max(score, +b || 0) + " / 10");
    $("#newbest").toggleClass("d-none", !isNew);
    show("#result");
  }

  $(".topic-btn").on("click", function () {
    start($(this).data("topic"));
  });
  $("#opts").on("click", ".opt", function () {
    answer($(this));
  });
  $("#next").on("click", function () {
    if (++i < qs.length) load();
    else finish();
  });
  $("#retry").on("click", function () {
    start(topic);
  });
  $("#again").on("click", function () {
    showScores();
    show("#pick");
  });
  $("#clearYes").on("click", function () {
    Object.keys(TOPICS).forEach(function (t) {
      try {
        localStorage.removeItem(key(t));
      } catch (e) {}
    });
    showScores();
  });
  $(document).on("keydown", function (e) {
    if (e.key >= "1" && e.key <= "4" && !$("#play").hasClass("d-none"))
      $("#opts .opt")
        .eq(+e.key - 1)
        .trigger("click");
  });

  showScores();
  var t = new URLSearchParams(location.search).get("topic");
  if (t && TOPICS[t]) start(t);
});
