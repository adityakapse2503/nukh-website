// Picks up src/Logo/Logo 5.png (the name is case-sensitive)
const logos = import.meta.glob("./Logo/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

export const CONFIG = {
  sheetUrl:
    "https://script.google.com/macros/s/AKfycbyJKE3BHTE5T4oykrcS0AAfY9cHwd2jpDp7WOheUBCHoC2eamUnkHIBFmkDAjnV6MIY6Q/exec",
  logoUrl: logos["./Logo/Logo.png"],
  whatsappGroupUrl: "https://chat.whatsapp.com/FVFYpLtSaNe20FJH0vvDIV",
  whatsappMessage: "Hello! I would like to know more about your products.",
  instagramUrl: "https://www.instagram.com/thenukhofficial",
};
