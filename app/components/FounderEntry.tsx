// Do not expose the Founder development service to customers until it is ready.
export default function FounderEntry({ className = "" }: { className?: string }) {
  if (process.env.NEXT_PUBLIC_DAON_FOUNDER_READY !== "true") return null;
  return (
    <a href="https://daon-founder.vercel.app/" className={className} target="_blank" rel="noopener noreferrer">
      다온 Founder AI 경영비서 이용하기
    </a>
  );
}
