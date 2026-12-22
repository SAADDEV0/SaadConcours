export const metadata = {
  // Repli seulement : chaque page de /tafem pose son propre titre.
  title: "TAFEM : préparation au concours des ENCG",
  description: "Préparer le TAFEM, le test d'accès aux ENCG après le Bac : méthode par type de question, sujets corrigés et générateur de tests.",
  openGraph: { title: "TAFEM : préparation au concours des ENCG", url: "/tafem", images: ["/opengraph-image"] },
};

export default function TafemLayout({ children }) {
  return children;
}
