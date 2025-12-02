import React, { useState } from "react";
import { Link } from "react-router";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is GameHub?",
      answer:
        "GameHub is a platform where you can discover, download, and play the best indie games. We connect gamers with talented developers from around the world, offering a curated selection of high-quality games across various genres.",
    },
    {
      question: "How do I download games from GameHub?",
      answer:
        "Simply browse our game library, click on the game you're interested in, and hit the 'Download' button. You'll need to create a free account to access downloads. Once downloaded, follow the installation instructions provided with each game.",
    },
    {
      question: "Are the games on GameHub free?",
      answer:
        "GameHub offers both free and premium games. Free games can be downloaded at no cost, while premium games require a one-time purchase. We also feature games with free trials so you can try before you buy.",
    },
    {
      question: "What are the system requirements?",
      answer:
        "System requirements vary by game. Each game page displays minimum and recommended specifications. Generally, most games run on Windows 10/11, macOS 10.15+, and popular Linux distributions. Make sure to check individual game requirements before downloading.",
    },
    {
      question: "Can I get a refund if I don't like a game?",
      answer:
        "Yes! We offer a 14-day refund policy for all purchased games, provided you've played less than 2 hours. Simply contact our support team with your order number, and we'll process your refund within 5-7 business days.",
    },
    {
      question: "How do I become a game developer on GameHub?",
      answer:
        "We welcome game developers! Visit our 'Developer Portal' and submit your game for review. Our team evaluates submissions based on quality, originality, and playability. Once approved, you can publish your game and reach our growing community of gamers.",
    },
    {
      question: "Is there a mobile app for GameHub?",
      answer:
        "Yes! GameHub is available on both iOS and Android. Download our mobile app to browse games, read reviews, and manage your library on the go. However, game downloads and gameplay are currently only available on desktop platforms.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can reach our support team via email at support@gamehub.com, through our Contact Us page, or via live chat available Monday-Friday, 9AM-6PM EST. We typically respond within 24 hours.",
    },
    {
      question: "Can I play games offline?",
      answer:
        "Most single-player games on GameHub can be played offline once downloaded and installed. However, multiplayer games and games with online features require an internet connection. Check individual game descriptions for specific requirements.",
    },
    {
      question: "How do I report a bug or technical issue?",
      answer:
        "If you encounter any bugs or technical issues, please email us at support@gamehub.com with details about the problem, including your system specifications and screenshots if possible. For game-specific issues, you can also contact the developer directly through the game's page.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-black py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-300">
            Got questions? We've got answers!
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-xl shadow-lg overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-800 transition-colors"
              >
                <h3 className="text-lg md:text-xl font-semibold text-white pr-8">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  <svg
                    className={`w-6 h-6 text-blue-500 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-5 text-gray-300 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Still have questions?
          </h2>
          <p className="text-gray-100 mb-6">
            We're here to help! Reach out to our support team.
          </p>
          <Link
            to={"/contact-section"}
            className="bg-blue-900 hover:bg-blue-400 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
