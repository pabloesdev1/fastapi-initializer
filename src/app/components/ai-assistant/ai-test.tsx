"use client";

import { useEffect, useRef, useState } from "react";
import {
  checkPromptAPI,
  createPromptSession,
  type PromptSession,
} from "../../utils/ai/prompt-api";

export default function AITest() {
  const sessionRef = useRef<PromptSession | null>(null);

  const [availability, setAvailability] = useState("Comprobando...");
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    checkPromptAPI()
      .then((result) => {
        setAvailability(
          result.supported
            ? `Disponible: ${result.availability}`
            : "Prompt API no disponible"
        );
      })
      .catch(() => setAvailability("No se pudo comprobar la API"));

    return () => {
      sessionRef.current?.destroy();
    };
  }, []);

  const initializeModel = async () => {
    try {
      setLoading(true);
      setError("");

      sessionRef.current = await createPromptSession();

      setAvailability("Modelo inicializado correctamente");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al inicializar el modelo"
      );
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!message.trim() || !sessionRef.current) return;

    try {
      setLoading(true);
      setError("");
      setResponse("");

      const result = await sessionRef.current.prompt(message);

      setResponse(result);
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al consultar el modelo"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: 40, maxWidth: 650 }}>
      <h2>Prompt API Test</h2>

      <p>{availability}</p>

      <button onClick={initializeModel} disabled={loading}>
        Inicializar modelo
      </button>

      <div style={{ marginTop: 20 }}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Escribe una pregunta..."
          disabled={!sessionRef.current || loading}
          style={{ padding: 10, width: "75%" }}
        />

        <button
          onClick={sendMessage}
          disabled={!sessionRef.current || loading || !message.trim()}
        >
          Enviar
        </button>
      </div>

      {loading && <p>Procesando...</p>}

      {response && (
        <div style={{ marginTop: 20 }}>
          <strong>Respuesta:</strong>
          <p>{response}</p>
        </div>
      )}

      {error && (
        <p style={{ color: "#ff6b6b" }}>{error}</p>
      )}
    </div>
  );
}
