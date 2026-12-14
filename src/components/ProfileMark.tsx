import Image from "next/image";

export default function ProfileMark({ className = "brand-mark" }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <Image
        className="profile-mark-image"
        src="/1796220736321.png"
        alt=""
        width={64}
        height={64}
        sizes="64px"
      />
    </span>
  );
}
