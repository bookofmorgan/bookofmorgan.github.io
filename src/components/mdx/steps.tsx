// Numbered "how it works" sequence. Use inside MDX:
//   <Steps>
//     <Step title="Capture">You record a voice memo.</Step>
//     <Step title="Transcribe">...</Step>
//   </Steps>
export function Steps({ children }: { children: React.ReactNode }) {
  return (
    <ol className="steps not-prose my-10 max-w-[68ch] border-t border-border">
      {children}
    </ol>
  );
}

export function Step({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="step grid grid-cols-[2.5rem_1fr] gap-x-4 py-5 border-b border-border">
      <span className="step-num font-mono text-xs text-text-fade pt-1" aria-hidden="true" />
      <div>
        <div className="font-sans text-[17px] font-medium text-text">{title}</div>
        <div className="font-sans text-[15px] leading-[1.7] text-text-dim mt-1">{children}</div>
      </div>
    </li>
  );
}
