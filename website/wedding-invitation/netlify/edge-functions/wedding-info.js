// Netlify Edge Function serving wedding invitation details as JSON
export default async (request, context) => {
  const weddingDateIso = "2027-02-09T18:00:00+05:30";
  const msRemaining = new Date(weddingDateIso).getTime() - Date.now();
  const daysUntilWedding = Math.max(0, Math.ceil(msRemaining / 86_400_000));

  const payload = {
    couple: {
      groom: "Nihal",
      bride: "Vijeta",
      hashtag: "#NihalFoundHisVijeta",
    },
    weddingDate: {
      display: "9th February 2027",
      iso: weddingDateIso,
      daysRemaining: daysUntilWedding,
    },
    venue: {
      name: "Ashirwad Marriage Garden",
      address: "Silapra, Govindgarh Road, Rewa, Madhya Pradesh",
      coordinates: {
        lat: 24.4926612,
        lng: 81.3027495,
      },
      appleMapsUrl: "https://maps.apple/p/Q~~ZBk5WdAapzQ",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=24.4926612,81.3027495",
    },
    events: [
      {
        id: "haldi",
        title: "Haldi Celebration",
        day: "MON",
        date: "8 February 2027",
        time: "6:00 PM Evening",
        venue: "Hometown",
      },
      {
        id: "sangeet",
        title: "Mehndi & Sangeet",
        day: "MON",
        date: "8 February 2027",
        time: "8:00 PM Evening",
        venue: "Hometown",
      },
      {
        id: "tilak",
        title: "Tilak Fhaldan",
        day: "TUE",
        date: "9 February 2027",
        time: "10:00 AM Morning",
        venue: "Ashirwad Marriage Garden, Silapra, Govindgarh Road, Rewa",
      },
      {
        id: "ring-ceremony",
        title: "Ring Ceremony",
        day: "TUE",
        date: "9 February 2027",
        time: "12:00 PM Afternoon",
        venue: "Ashirwad Marriage Garden, Silapra, Govindgarh Road, Rewa",
      },
      {
        id: "wedding-reception",
        title: "Barat Wedding Ceremony & Reception",
        day: "TUE",
        date: "9 February 2027",
        time: "6:00 PM Evening",
        venue: "Ashirwad Marriage Garden, Silapra, Govindgarh Road, Rewa",
      },
    ],
    visitor: {
      city: context.geo?.city ?? null,
      country: context.geo?.country?.name ?? null,
      timezone: context.geo?.timezone ?? null,
    },
    generatedAt: new Date().toISOString(),
  };

  return Response.json(payload, {
    status: 200,
    headers: {
      "cache-control": "no-store",
    },
  });
};

export const config = {
  path: "/api/wedding-info",
  method: ["GET"],
};
