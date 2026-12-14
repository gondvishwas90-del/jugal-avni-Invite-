/**
 * Generates and downloads an .ics calendar event for Jugal & Avni's wedding celebration.
 */
export function downloadWeddingIcs(): void {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Jugal and Avni//Royal Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:jugal-avni-wedding-2027@panchalfamily.com",
    "DTSTAMP:20261203T120000Z",
    "DTSTART;VALUE=DATE:20270226",
    "DTEND;VALUE=DATE:20270301",
    "SUMMARY:Jugal & Avni — Royal Wedding Celebrations",
    "DESCRIPTION:Hosted by The Panchal Family. Three days of Engagement, Mehendi & Haldi, Sangeet, and the Sacred Wedding at Shiv Vilas Resort, Kukas, Jaipur.",
    "LOCATION:Shiv Vilas Resort, Kukas, Jaipur, Rajasthan, India",
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Jugal-and-Avni-Wedding-2027.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
