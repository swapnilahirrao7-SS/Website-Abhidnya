/**
 * D&B D-U-N-S Registered website seal.
 * HTTPS iframe embed from the DRS installation guide
 * (WordPress / referrer-safe option) for Domain=abhidnyaagro.in.
 */
export default function DunsRegisteredSeal({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center justify-center rounded-xl bg-white p-2 leading-none shadow-sm ${className}`}>
      <iframe
        id="TpTpmsSealIFrm"
        src="https://profiles.dunsregistered.com/TpTpmsSeal.aspx?Domain=abhidnyaagro.in&Directory="
        title="D&B D-U-N-S Registered"
        width={114}
        height={97}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block border-0 bg-white"
        style={{ overflow: "hidden", colorScheme: "normal" }}
      />
    </div>
  );
}
