import { useState } from "react";

export default function SqlPage() {
  const sqlCode = `
CREATE DATABASE gestion_clients;

USE gestion_clients;

CREATE TABLE clients (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nom VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE produits (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nom VARCHAR(255) NOT NULL,
  description TEXT DEFAULT '',
  prix INT NOT NULL
);

INSERT INTO produits (nom, description, prix) VALUES
('Téléviseur LED 55"', 'Téléviseur LED 4K Ultra HD avec Smart TV intégrée.', 8990),
('Smartphone Galaxy S23', 'Smartphone haut de gamme avec écran AMOLED et triple caméra.', 6990),
('Ordinateur Portable', 'Ordinateur portable 15,6" avec processeur Intel Core i7 et 16 Go de RAM.', 12990),
('Casque Audio Sans Fil', 'Casque audio sans fil avec réduction de bruit active.', 1990),
('Montre Connectée', 'Montre connectée avec suivi d''activité et notifications intelligentes.', 2490);
`;

  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(sqlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const highlight = (code) => {
    return code
      .replace(/(CREATE|TABLE|INSERT|INTO|VALUES|DATABASE|USE)/g, '<span class="kw">$1</span>')
      .replace(/(\bINT\b|\bTEXT\b|\bVARCHAR\b)/g, '<span class="type">$1</span>')
      .replace(/('.*?')/g, '<span class="str">$1</span>')
      .replace(/(\b\d+\b)/g, '<span class="num">$1</span>');
  };

  return (
    <div className="container">
      <div className="header">
        <h1>SQL Script</h1>

        <button onClick={copyToClipboard}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <pre
        className="codeBox"
        dangerouslySetInnerHTML={{ __html: highlight(sqlCode) }}
      />

      <style jsx>{`
        .container {
          min-height: 100vh;
          background: #f8fafc;
          padding: 40px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas;
          color: #0f172a;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        h1 {
          font-size: 22px;
          font-weight: 600;
          color: #1e293b;
        }

        button {
          background: #2563eb;
          border: none;
          padding: 8px 14px;
          border-radius: 8px;
          color: white;
          cursor: pointer;
          font-weight: 500;
          transition: 0.15s;
        }

        button:hover {
          background: #1d4ed8;
        }

        .codeBox {
          background: #ffffff;
          padding: 18px;
          border-radius: 10px;
          border: 1px solid #e2e8f0;
          overflow-x: auto;
          line-height: 1.6;
          font-size: 14px;
        }

        :global(.kw) {
          color: #2563eb;
          font-weight: 600;
        }

        :global(.type) {
          color: #7c3aed;
        }

        :global(.str) {
          color: #b45309;
        }

        :global(.num) {
          color: #16a34a;
        }
      `}</style>
    </div>
  );
}