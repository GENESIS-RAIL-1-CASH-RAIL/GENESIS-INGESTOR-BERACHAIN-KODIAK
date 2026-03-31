export const CONFIG = {
  EXCHANGE: "BERACHAIN_KODIAK" as const,
  SOURCE: "berachain-kodiak" as const,
  TYPE: "DEX" as const,
  CHAIN: "berachain" as const,
  PORT: parseInt(process.env.PORT || "9700", 10),
  SERVICE_NAME: "GENESIS-INGESTOR-BERACHAIN-KODIAK",
  API_URL: "https://api.kodiak.finance/v1/pools",
  TICKER_URL: "",
  INGESTION_GATE_URL: process.env.INGESTION_GATE_URL || "http://genesis-ingestion-gate:8700/ingest",
  FETCH_TIMEOUT_MS: parseInt(process.env.FETCH_TIMEOUT_MS || "10000", 10),
  VERSION: "2.0.0-sf",
};
