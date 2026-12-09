import Image from "next/image";

export function NewsImage({
  eager, sizes, src,
}: {
  eager?: boolean;
  sizes: string;
  src?: string;
}) {
  if (!src) {
    return (
      <div className={"absolute inset-0 grid place-items-center bg-white/5"}>
        <Image alt={""} className={"size-16 rounded-2xl"} height={64} src={"/shahr/icon-192.png"} width={64} />
      </div>
    );
  }

  return (
    <Image
      alt={""}
      className={"object-cover"}
      fetchPriority={eager ? "high" : undefined}
      fill
      loading={eager ? "eager" : undefined}
      sizes={sizes}
      src={src}
    />
  );
}
