import Image from 'next/image';

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="https://storage.googleapis.com/res-config-a-eab9e.appspot.com/public%2Fimages%2F1722421397441_2.png"
      alt="Enter Technologies Ltd. Logo"
      width={204}
      height={60}
      className={className}
      priority
    />
  );
}
