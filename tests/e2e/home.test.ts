import {test, expect} from "@playwright/test";

test("has title", async ({page}) => {
  await page.goto("/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Hulkastorus/);
});

test("request invite button", async ({page}) => {
  await page.goto("/");
  const requestInviteButton = page.getByText("Request an Invite");
  await expect(requestInviteButton).toBeVisible();
});

test("hero section", async ({page}) => {
  await page.goto("/");

  // Check for the main headline
  const headline = page.getByText("Dev-Friendly Cloud Storage, Hulk-Strong.");
  await expect(headline).toBeVisible();

  // Check for the subtitle
  const subtitle = page.getByText(
    "Instant public URLs & frictionless CLI / Python uploads — minus the SDK bloat.",
  );
  await expect(subtitle).toBeVisible();
});

test("feature cards", async ({page}) => {
  await page.goto("/");

  // Check for the three feature cards
  const oneCommandShare = page.getByText("One-Command Share");
  await expect(oneCommandShare).toBeVisible();

  const keylessAuth = page.getByText("Keyless Auth Flow");
  await expect(keylessAuth).toBeVisible();

  const mlAssetReady = page.getByText("ML-Asset Ready");
  await expect(mlAssetReady).toBeVisible();
});

test("pricing section", async ({page}) => {
  await page.goto("/");

  // Check for pricing section
  const pricingTitle = page.getByRole("heading", {name: "Pricing"});
  await expect(pricingTitle).toBeVisible();

  // Check for pricing plans
  const freePlan = page.getByRole("heading", {name: "Free"});
  await expect(freePlan).toBeVisible();

  const proPlan = page.getByRole("heading", {name: "Pro"});
  await expect(proPlan).toBeVisible();

  const tresCommasPlan = page.getByRole("heading", {name: "Tres Commas"});
  await expect(tresCommasPlan).toBeVisible();
});
