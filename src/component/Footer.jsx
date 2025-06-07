import { FaFacebookF, FaLinkedinIn, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-green-500 text-white py-10">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-2xl font-bold mb-4">🌿 GreenLeaf</h3>
        <p className="text-sm mb-6 max-w-xl mx-auto">
          Growing happiness one plant at a time. Thank you for being a part of our green journey!
        </p>

        <div className="flex justify-center gap-6 mb-6">
          <a href="https://www.facebook.com/share/16aaR3bJj6/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
            <FaFacebookF className="text-xl transition-transform hover:scale-125" />
          </a>
          <a href="https://www.linkedin.com/in/proyash-das-bb667b267/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300">
            <FaLinkedinIn className="text-xl transition-transform hover:scale-125" />
          </a>
          <a href="https://github.com/pdp43" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
            <FaGithub className="text-xl transition-transform hover:scale-125" />
          </a>
        </div>

        <p className="text-xs text-gray-300">
          © {new Date().getFullYear()} GreenLeaf. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
