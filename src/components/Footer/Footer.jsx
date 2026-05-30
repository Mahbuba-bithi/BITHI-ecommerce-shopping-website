import React from "react";
import footerPattern from "../../assets/website/footer-pattern.jpg";
import logo from "../../assets/logo (1).png";

const Footer = () => {
  const BannerImg = {
    backgroundImage: `url(${footerPattern})`,
    backgroundPosition: "bottom",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    height: "100%",
    width: "100%",
  };

  const FooterLinks = [
    { title: "Home", link: "/#" },
    { title: "About", link: "/#about" },
    { title: "Contact", link: "/#contact" },
    { title: "Blog", link: "/#blog" },
  ];

  return (
    <div style={BannerImg} className="text-white mb-20">
      <div className="container mx-auto py-20 px-5">
        
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* company details */}
          <div>
            <img src={logo} alt="logo" className="w-16 mb-3" />
            <h1 className="text-2xl font-bold">BITHI</h1>
            <p className="text-sm mt-2 text-gray-200">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Aliquam ut, consectetur.
            </p>
          </div>

          {/* links */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
            <ul className="space-y-2">
              {FooterLinks.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.link}
                    className="text-gray-200 hover:text-white transition"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* extra section */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Contact</h2>
            <p className="text-gray-200">
              Email: info@bithi.com <br />
              Phone: +880 123 456 789
            </p>
          </div>

        </div>

        {/* bottom line */}
        <div className="text-center mt-10 text-gray-300 text-sm">
          © {new Date().getFullYear()} BITHI. All rights reserved.
        </div>

      </div>
    </div>
  );
};

export default Footer;