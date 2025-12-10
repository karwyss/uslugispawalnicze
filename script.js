// ============================================
// KONFIGURACJA FORMULARZA KONTAKTOWEGO
// ============================================
// Aby formularz działał, skonfiguruj jedną z opcji:

// OPCJA 1 (ZALECANA - najprostsza): Web3Forms
// 1. Wejdź na https://web3forms.com/
// 2. Wprowadź swój email i otrzymaj darmowy access key
// 3. Zastąp poniżej "dfbf0154-abd1-46ea-a32b-2675a82ce6ef" swoim kluczem
const WEB3FORMS_ACCESS_KEY = "dfbf0154-abd1-46ea-a32b-2675a82ce6ef";

// Email, na który mają przychodzić wiadomości
const RECIPIENT_EMAIL = "jajkopatatajko199@gmail.com"; // Zastąp swoim emailem

// OPCJA 2: EmailJS (wymaga więcej konfiguracji)
// 1. Wejdź na https://www.emailjs.com/
// 2. Zarejestruj się, utwórz service i template
// 3. Odkomentuj i uzupełnij poniższe zmienne:
// const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
// const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
// const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
// ============================================

const popup = document.getElementById("kontakt-popup");
const openBtn = document.getElementById("kontakt-link");
const closeBtn = document.getElementById("close-popup");

// Mobile menu toggle
$(document).ready(function() {
    $(".menu-toggle").click(function() {
        $(".nav-links").toggleClass("active");
        $(this).text($(this).text() === "☰" ? "✕" : "☰");
    });

    // Close menu when clicking on a link (mobile)
    $(".nav-links a").click(function() {
        if (window.innerWidth <= 768) {
            $(".nav-links").removeClass("active");
            $(".menu-toggle").text("☰");
        }
    });
});

$(document).ready(function() {
    const $popup = $("#kontakt-popup");
    const $content = $(".popup-content");

    $(".kontakt-link").click(function() {
        $popup.fadeIn(200); // pokaz tło
        $content.fadeIn(300); // eleganckie pojawienie okienka
    });

    $("#close-popup").click(function() {
        $content.fadeOut(300, function() {
            $popup.fadeOut(200); // zamknij tło po animacji
        });
    });

    $popup.click(function(e) {
        if (e.target.class === "kontakt-popup") {
            $content.fadeOut(300, function() {
                $popup.fadeOut(200);
            });
        }
    });
});


$(document).ready(function() {
    const $popup = $("#query-popup");
    const $content = $(".popup-content", $popup);

    // Otwórz popup formularza
    $("#send-query").click(function() {
        $popup.fadeIn(200);
        $content.fadeIn(300);
    });

    // Zamknij popup po kliknięciu ×
    $("#close-query").click(function() {
        $content.fadeOut(300, function() {
            $popup.fadeOut(200);
        });
    });

    // Zamknij po kliknięciu w tło
    $popup.click(function(e) {
        if (e.target.id === "query-popup") {
            $content.fadeOut(300, function() {
                $popup.fadeOut(200);
            });
        }
    });

    
    // Obsługa formularza
    $("#query-form").submit(function(e) {
        e.preventDefault(); // nie przeładowuj strony
        
        // Ukryj poprzednie komunikaty
        $("#query-success").hide();
        $("#query-error").hide();
        $("#query-loading").show();
        $("#submit-btn").prop("disabled", true).text("Wysyłanie...");
        
        // Pobierz dane z formularza
        const formData = {
            name: $("#form-name").val().trim(),
            email: $("#form-email").val().trim(),
            phone: $("#form-phone").val().trim() || "Nie podano",
            message: $("#form-message").val().trim()
        };
        
        // Walidacja
        if (!formData.name || !formData.email || !formData.message) {
            $("#query-loading").hide();
            $("#query-error").text("Proszę wypełnić wszystkie wymagane pola.").show();
            $("#submit-btn").prop("disabled", false).text("Wyślij");
            return;
        }
        
        // Wysyłanie przez Web3Forms (prostsze rozwiązanie)
        if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
            fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    subject: "Nowe zapytanie - Usługi Spawalnicze Wadowice",
                    from_name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    message: `Nowe zapytanie od: ${formData.name}\nEmail: ${formData.email}\nTelefon: ${formData.phone}\n\nWiadomość:\n${formData.message}`,
                    to_email: RECIPIENT_EMAIL
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    handleFormSuccess();
                } else {
                    throw new Error(data.message || "Błąd wysyłania formularza");
                }
            })
            .catch(function(error) {
                console.error("Form submission error:", error);
                handleFormError("Nie udało się wysłać formularza. Spróbuj ponownie lub zadzwoń: 667 636 348");
            });
            return; // Zatrzymaj wykonanie - nie próbuj używać EmailJS
        } 
        // Alternatywa: EmailJS (wymaga konfiguracji) - tylko jeśli Web3Forms nie jest skonfigurowany
        else if (typeof emailjs !== 'undefined' && typeof EMAILJS_PUBLIC_KEY !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
            emailjs.init(EMAILJS_PUBLIC_KEY);
            
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                from_name: formData.name,
                from_email: formData.email,
                phone: formData.phone,
                message: formData.message,
                to_email: RECIPIENT_EMAIL
            })
            .then(function(response) {
                handleFormSuccess();
            }, function(error) {
                console.error("EmailJS error:", error);
                handleFormError("Nie udało się wysłać formularza. Spróbuj ponownie lub zadzwoń: 667 636 348");
            });
        }
        // Jeśli żadna metoda nie jest skonfigurowana, pokaż instrukcję
        else {
            handleFormError("Formularz nie jest jeszcze skonfigurowany. Proszę zadzwonić: 667 636 348");
        }
        
        // Funkcje pomocnicze
        function handleFormSuccess() {
            $("#query-loading").hide();
            $("#query-error").hide();
            $("#query-form").hide();
            $("#query-success").show();
            $("#query-form")[0].reset();
            
            setTimeout(function() {
                $content.fadeOut(300, function() {
                    $popup.fadeOut(200);
                    $("#query-form").show();
                    $("#query-success").hide();
                    $("#submit-btn").prop("disabled", false).text("Wyślij");
                });
            }, 2000);
        }
        
        function handleFormError(errorMessage) {
            $("#query-loading").hide();
            $("#query-success").hide();
            $("#query-error").text(errorMessage).show();
            $("#submit-btn").prop("disabled", false).text("Wyślij");
        }
    });
});
