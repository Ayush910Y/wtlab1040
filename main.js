/* Simple JavaScript & jQuery Script — Ayush S (BCSL504) */

document.addEventListener("DOMContentLoaded", function () {
  // Set current year in footer
  var yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Print buttons
  document.querySelectorAll("[data-print]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });

  // Calculate age on Bio-data page (DOB: 17/07/2005)
  var ageEl = document.getElementById("computedAge");
  if (ageEl) {
    var dob = new Date(2005, 6, 17);
    var now = new Date();
    var age = now.getFullYear() - dob.getFullYear();
    var m = now.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
      age--;
    }
    ageEl.textContent = "(" + age + " years)";
  }

  // Set today's date on Bio-data declaration
  var declDate = document.getElementById("declarationDate");
  if (declDate) {
    var today = new Date();
    declDate.textContent = today.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
    declDate.setAttribute("datetime", today.toISOString().split("T")[0]);
  }
});

// Simple jQuery interactions (no animations)
if (window.jQuery) {
  window.jQuery(function ($) {
    // Mobile menu toggle
    $("#mobileMenuBtn").on("click", function () {
      $("#navLinks").toggleClass("open");
    });

    // Contact form validation
    $("#contactForm").on("submit", function (e) {
      e.preventDefault();
      var name = $.trim($("#senderName").val());
      var email = $.trim($("#senderEmail").val());
      var topic = $("#inquiryTopic").val();
      var message = $.trim($("#senderMessage").val());
      var $feedback = $("#contactFeedback");

      if (!name || !email || !message) {
        $feedback
          .addClass("error")
          .html("<strong>Please fill in all fields</strong> before submitting.")
          .show();
        return;
      }

      var mailtoHref =
        "mailto:tarun.ms1707@gmail.com?subject=" +
        encodeURIComponent("[" + topic + "] Message from " + name) +
        "&body=" +
        encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message);

      $feedback
        .removeClass("error")
        .html(
          "<strong>Thank you, " +
            $("<div>").text(name).html() +
            ".</strong> Your message is ready: " +
            '<a href="' + mailtoHref + '">Send via Email</a>'
        )
        .show();

      this.reset();
    });
  });
}
