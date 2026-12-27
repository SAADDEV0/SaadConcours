import NouvelleMethode from "../../_features/NouvelleMethode";
import donnees from "@/lib/nouvelleMethode.json";

export const metadata = { title: "Nouvelle méthode" };

// Les données passent en props : elles restent dans la page, derrière la
// connexion, et pas dans un fichier JavaScript public.
export default function Page() {
  return <NouvelleMethode cours={donnees.cours} cahiers={donnees.cahiers} />;
}
