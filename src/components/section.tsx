import type React from "react";

function Section({
  children,
  styles,
}: {
  children: React.ReactNode;
  styles: string;
}) {
  return (
    <section className={` mt-14 py-3 px-2 md:px-10 ${styles}`}>
      {children}
    </section>
  );
}
export default Section;
