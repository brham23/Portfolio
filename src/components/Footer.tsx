import { ArrowUp } from "lucide-react";
import { contact, person } from "@/content/profile";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-mist">
      <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Logo light />
          <p className="text-sm text-mist/70">{person.role}</p>
        </div>
        <div className="flex items-center justify-between gap-6 text-sm text-mist/70">
          <p>
            © {new Date().getFullYear()} {person.name} · {contact.location}
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 text-mist hover:text-white">
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
