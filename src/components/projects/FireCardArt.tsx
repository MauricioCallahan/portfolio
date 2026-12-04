import Image from "next/image";

// The "On fire" house from the FIRE page, shown on a stone panel sized like the other card images (20:13).
export default function FireCardArt() {
  return (
    <div className="fire-card-art">
      <Image
        src="/images/projects/fire/house-3-fire.svg"
        alt="A cartoon house with flames on its roof"
        width={280}
        height={304}
      />
    </div>
  );
}
