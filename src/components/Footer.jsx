import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Instagram, Facebook } from 'lucide-react';

const footerLinkGroups = [
    { title: "Get Help", path: "/dummy", links: ["Order Status", "Delivery", "Returns", "Contact Us"] },
    { title: "About KIZARU", path: "/dummy", links: ["Our Story", "News", "Careers"] },
];

const socialLinks = [
    { icon: <Twitter />, url: "https://twitter.com" },
    { icon: <Instagram />, url: "https://instagram.com" },
    { icon: <Facebook />, url: "https://facebook.com" },
];

function Footer() {
  return (
    <footer id="footer" className="bg-black border-t border-gray-900 mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 flex-grow">
            {footerLinkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-heading text-white uppercase tracking-wider">{group.title}</h3>
                <ul className="mt-4 space-y-3 font-body">
                  {group.links.map((link) => (
                    <li key={link}>
                      <Link to={group.path} className="text-gray-400 hover:text-white transition-colors">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-800 my-8"></div>
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 font-body">
          <p>&copy; {new Date().getFullYear()} KIZARU, Inc. All Rights Reserved</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <Link to="/dummy" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link to="/dummy" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

