import { describe, expect, it } from "vitest";
import { hairSalonSchema, pageHead } from "@/lib/seo";

describe("Salon search data", () => {
  it("uses the supplied address and phone", () => {
    const data = hairSalonSchema("");
    expect(data.telephone).toBe("+39 329 635 6935");
    expect(data.address).toMatchObject({ streetAddress: "Via Noci 113", postalCode: "70017", addressLocality: "Putignano" });
  });
  it("uses the supplied email and exact opening hours", () => {
    const data = hairSalonSchema("");
    expect(data.email).toBe("hairshow03@gmail.com");
    expect(data.openingHoursSpecification).toEqual([
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "13:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday"], opens: "15:30", closes: "20:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "09:00", closes: "18:00" },
    ]);
  });
  it("keeps each page canonical on its own public URL", () => {
    expect(pageHead({ path: "/servizi", title: "Servizi", description: "Servizi", image: "" }).links).toEqual([{ rel: "canonical", href: "https://putignano-style-shelf.lovable.app/servizi" }]);
  });
});