import { shop } from "@/lib/shop";

function logoAreaLine(): string {
  const area = shop.area.toUpperCase();
  const branch =
    "branchLabel" in shop && shop.branchLabel
      ? ` · ${String(shop.branchLabel).toUpperCase()}`
      : "";
  const city = shop.city.includes(",")
    ? (shop.city.split(",").pop()?.trim().toUpperCase() ?? "NASHIK")
    : shop.city.toUpperCase();
  return `${area}${branch} · ${city}`;
}

export default function Logo() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <div className="logo-wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="logo-img"
        src={`${basePath}/logo.png`}
        alt={`${shop.name} ${shop.area}`}
      />
      <h1 className="logo-title">{shop.name.toUpperCase()}</h1>
      <p className="logo-area">{logoAreaLine()}</p>
      <div className="logo-line" aria-hidden="true" />
    </div>
  );
}