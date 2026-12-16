import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SocialLinks } from "@/components/social-links";

const profiles = {
  Instagram: "https://www.instagram.com/hairshow_parrucchieri",
  Facebook: "https://www.facebook.com/Hairshowparrucchieri",
  TikTok: "https://www.tiktok.com/@hairshow.parrucch",
};

describe("Salon social links", () => {
  it.each(Object.entries(profiles))("links %s to the official salon profile", (name, url) => {
    render(<SocialLinks />);
    expect(screen.getByRole("link", { name: `${name} Hairshow (si apre in una nuova scheda)` })).toHaveAttribute("href", url);
  });
});
