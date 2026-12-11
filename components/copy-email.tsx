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
      <button className="button button-outline" type="button" onClick={copy}>Copiar e-mail</button>
      <p role="status">{message}</p>
    </div>
  );
}
