export default async function handler(req, res) {
  try {
    const response = await fetch("https://api.abuseipdb.com/api/v2/blacklist", {
      headers: {
        Key: process.env.ABUSEIPDB_API_KEY,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`AbuseIPDB API error: ${response.status}`);
    }

    const data = await response.json();

    // Simplify the response for your frontend
    const threats = data.data.slice(0, 10).map((entry, index) => ({
      id: index + 1,
      type: "IP",
      value: entry.ipAddress,
      confidence: entry.abuseConfidenceScore,
      source: "AbuseIPDB",
    }));

    res.status(200).json(threats);
  } catch (error) {
    console.error("Threat intel fetch failed:", error);
    res.status(500).json({ error: "Failed to fetch threat data" });
  }
}

