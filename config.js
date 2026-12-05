// Gartenmond: Verbindung zu eurem Supabase-Projekt
// Alle Werte hier sind öffentlich und dürfen auf GitHub stehen. Die Zugriffsregeln in der
// Datenbank sorgen dafür, dass nur das angemeldete Haushaltskonto Daten sieht.
// Niemals den "service_role"- oder "secret"-Schlüssel hier eintragen.
window.GARTENMOND_CONFIG = {
  url: "https://cltvezxixtuximswyfkt.supabase.co",
  key: "sb_publishable_jNXMhXybI2ehKlOWOYi9uw_vcSvLBCq",
  // Gemeinsames Haushaltskonto (in Supabase unter Authentication > Users angelegt)
  household: "fbatliner+garten@hotmail.com",
  // Öffentlicher Schlüssel für Push-Nachrichten (der private liegt als Secret bei GitHub)
  vapidPublicKey: "BIMlUyONRKhZuX9o513S93UMnVC4zKsucQraN7lRSUhXCYlfj61lC0cPjl-YzyiDKFEHg-Mtbp1HhdofiD4FDO4",
  // Absender-Kennung für Push-Nachrichten
  site: "https://guerilla1821.github.io/gartenmond/"
};
