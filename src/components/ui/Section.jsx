import { cn } from "../../utils/cn";

const Section = ({ className, children }) => {
  return (
    <section className={cn("py-12 sm:py-16", className)}>{children}</section>
  );
};

export default Section;
