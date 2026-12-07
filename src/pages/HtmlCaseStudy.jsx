import { useEffect } from "react";

export default function HtmlCaseStudy({ title, src }) {
  useEffect(() => {
    document.title = `${title} — Tanja Nel`;
    document.body.classList.add("nexus-study-open");
    return () => {
      document.title = "Tanja Nel — UI/UX Portfolio";
      document.body.classList.remove("nexus-study-open");
    };
  }, [title]);

  return (
    <iframe
      className="nexus-study-frame"
      title={`${title} UX Case Study`}
      src={src}
    />
  );
}
