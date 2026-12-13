import type { Metadata } from "next";
import AccessPass from "../components/AccessPass";

export const metadata: Metadata = {
  title: "Access Pass — Prep404 free, need-based • Prep404",
  description:
    "Everything in Pro Season, free. Approved through your school, madrasa or NGO partner. No income questions on screen.",
};

export default function AccessPassPage() {
  return <AccessPass />;
}
