import { FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-neutral-800">
      <div className="max-w-screen-lg mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-center sm:text-left">
            <p className="text-amber-500 font-semibold">David Brigido</p>
            <p className="text-sm text-neutral-500 mt-1">
              davidgomesbrigido@gmail.com
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/david-brigido/"
              target="_blank"
              aria-label="LinkedIn"
              className="text-neutral-500 hover:text-amber-500 transition-colors"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://github.com/DavidGBbr"
              target="_blank"
              aria-label="GitHub"
              className="text-neutral-500 hover:text-amber-500 transition-colors"
            >
              <FaGithub size={20} />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-neutral-800/50 text-center">
          <p className="text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} David Brigido
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
