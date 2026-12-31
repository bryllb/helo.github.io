const cursor = document.querySelector(".custom-cursor");
const SIZE = 64;
const HOTSPOT = SIZE / 3;

if (cursor) {
  window.addEventListener("pointermove", (e) => {
    const x = e.clientX - HOTSPOT;
    const y = e.clientY - HOTSPOT;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });

  document.addEventListener("pointerleave", () => {
    cursor.style.opacity = "0";
  });

  document.addEventListener("pointerenter", () => {
    cursor.style.opacity = "1";
  });
}

const ALLOWED_USERS = new Set(["klara", "wonny", "rizu"]);

if (document.body?.dataset.requiresAuth === "true") {
  const savedUser = sessionStorage.getItem("authUser");
  if (!savedUser || !ALLOWED_USERS.has(savedUser)) {
    window.location.replace("./index.html");
  }
}

const loginForm = document.querySelector("#login-form");

function checkUserAndRedirect(rawName) {
  const user = rawName.trim().toLowerCase();

  if (ALLOWED_USERS.has(user)) {
    sessionStorage.setItem("authUser", user);
    window.location.assign("./login.html");
    return true;
  }

  return false;
}

if (loginForm) {
  const nameInput = document.querySelector("#name");
  const submitButton = document.querySelector("#submit-button");
  const statusMessage = document.querySelector("#status");
  const redirectLink = document.querySelector("#redirect-link");

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!nameInput) return;

    if (redirectLink) redirectLink.hidden = true;
    if (submitButton) submitButton.disabled = true;
    if (statusMessage) statusMessage.textContent = "Checking...";

    if (checkUserAndRedirect(nameInput.value)) {
      return;
    }

    if (statusMessage) statusMessage.textContent = " ";
    if (redirectLink) redirectLink.hidden = false;
    if (submitButton) submitButton.disabled = false;
  });
}
const notifBtn = document.getElementById('notif-btn');
const giftBtn = document.getElementById('gift-btn');
const christmasMessage = document.getElementById('christmas-message');
const holidayMessage = document.getElementById('holiday-message');
const loveMessage = document.getElementById('love-message');
const whileMessage = document.getElementById('while-message');
const obviousMessage = document.getElementById('obvious-message');
const properlyMessage = document.getElementById('properly-message');
const haveMessage = document.getElementById('have-message');
const bigMessage = document.getElementById('big-message');
const crushMessage = document.getElementById('crush-message');
const toYouMessage = document.getElementById('to-you-message');
const finalMessage = document.getElementById('final-message');
const nextFinalMessage = document.getElementById('next-final-message');

if (notifBtn && giftBtn) {
  notifBtn.addEventListener('click', () => {
    notifBtn.hidden = true;
    giftBtn.hidden = false;
  });
}

if (giftBtn && christmasMessage && holidayMessage && loveMessage && whileMessage && obviousMessage && properlyMessage && haveMessage && bigMessage && crushMessage && toYouMessage && finalMessage && nextFinalMessage) {
  let messageTimeout;

  giftBtn.addEventListener('click', () => {
    christmasMessage.hidden = false;
    holidayMessage.hidden = false;
    loveMessage.hidden = true;
    whileMessage.hidden = true;
    obviousMessage.hidden = true;
    properlyMessage.hidden = true;
    haveMessage.hidden = true;
    bigMessage.hidden = true;
    crushMessage.hidden = true;
    toYouMessage.hidden = true;
    finalMessage.hidden = true;
    nextFinalMessage.hidden = true;
    window.clearTimeout(messageTimeout);
    messageTimeout = window.setTimeout(() => {
      holidayMessage.hidden = true;
      loveMessage.hidden = false;
      messageTimeout = window.setTimeout(() => {
        loveMessage.hidden = true;
        whileMessage.hidden = false;
        messageTimeout = window.setTimeout(() => {
          whileMessage.hidden = true;
          obviousMessage.hidden = false;
          messageTimeout = window.setTimeout(() => {
            obviousMessage.hidden = true;
            properlyMessage.hidden = false;
            messageTimeout = window.setTimeout(() => {
              properlyMessage.hidden = true;
              haveMessage.hidden = false;
              messageTimeout = window.setTimeout(() => {
                haveMessage.hidden = true;
                bigMessage.hidden = false;
                messageTimeout = window.setTimeout(() => {
                  bigMessage.hidden = true;
                  crushMessage.hidden = false;
                  messageTimeout = window.setTimeout(() => {
                    crushMessage.hidden = true;
                    toYouMessage.hidden = false;
                    messageTimeout = window.setTimeout(() => {
                      toYouMessage.hidden = true;
                      finalMessage.hidden = false;
                      messageTimeout = window.setTimeout(() => {
                        finalMessage.hidden = true;
                        nextFinalMessage.hidden = false;
                        messageTimeout = window.setTimeout(() => {
                          christmasMessage.hidden = true;
                        }, 9000);
                      }, 9000);
                    }, 1200);
                  }, 1200);
                }, 1200);
              }, 2000);
            }, 2000);
          }, 2000);
        }, 1500);
      }, 1400);
    }, 2000);
  });
}
