"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("E-mail copiado.");
    } catch {
      setMessage("Não consegui copiar. Você pode selecionar o endereço acima.");
    }
  }

  return (
    <div className="copy-email">
      <div className="contact-action-row">
        <a className="button button-primary" href={`mailto:${email}`}>Enviar e-mail</a>
        <button className="button button-outline" type="button" onClick={copy}>Copiar e-mail</button>
      </div>
      <p role="status">{message}</p>
    </div>
  );
}
