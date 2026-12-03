import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import './FAQPage.css';
import faqIllustration from '../assets/faq-illustration.png';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  items: FAQItem[];
}

const faqData: FAQCategory[] = [
  {
    title: 'About TRDFIN',
    items: [
      {
        question: 'What is TRDFIN Support Services?',
        answer: 'TRDFIN is a premier provider of comprehensive support services tailored to meet the unique needs of modern businesses, empowering them to operate more efficiently and with greater confidence.'
      },
      {
        question: 'Where are you located?',
        answer: 'We are headquartered in Mylapore, Chennai, but we provide services to clients globally with scalable support models.'
      },
      {
        question: 'What industries do you serve?',
        answer: 'We serve a diverse range of industries including IT, healthcare, finance, logistics, and retail, offering specialized support solutions for each sector.'
      }
    ]
  },
  {
    title: 'Services & Support',
    items: [
      {
        question: 'How can I request a service?',
        answer: 'You can request a service by reaching out to us via the Contact page or by directly emailing our support team at info@dummy.com.'
      },
      {
        question: 'Do you offer 24/7 support?',
        answer: 'Yes, we provide 24/7 dedicated support to ensure that your business operations run smoothly without any interruptions.'
      },
      {
        question: 'What are your service level agreements (SLAs)?',
        answer: 'Our SLAs are customized based on the specific needs and tier of the service you choose. We guarantee high responsiveness and resolution rates.'
      }
    ]
  },
  {
    title: 'General Queries',
    items: [
      {
        question: 'How do I contact the support team?',
        answer: 'You can contact us via phone at +91 98765 43210 or by email. Detailed contact information is available on our Contact page.'
      },
      {
        question: 'Are there any career opportunities?',
        answer: 'Yes! Please visit our Careers page to view our current openings and submit your application.'
      },
      {
        question: 'Do you provide custom solutions?',
        answer: 'Absolutely. We understand that no two businesses are alike, and we work closely with you to develop bespoke support strategies that drive real results.'
      }
    ]
  }
];

const FAQPage: React.FC = () => {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

  const toggleItem = (categoryIndex: number, itemIndex: number) => {
    const key = `${categoryIndex}-${itemIndex}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="faq-page">

      {/* ── Hero ── */}
      <section className="faq-hero">
        <div className="faq-hero-left">
          <p className="faq-hero-eyebrow">Support Center</p>
          <h1 className="faq-hero-title">Frequently Asked<br />Questions</h1>
          <p className="faq-hero-desc">
            Have questions about TRDFIN Support Services?&nbsp;
            We have answers. Here are the most common responses that may be helpful.
          </p>
          <Link to="/contact" className="faq-hero-btn">Talk to Us</Link>
        </div>
        <div className="faq-hero-right">
          <div className="faq-hero-img-wrap">
            <img src={faqIllustration} alt="TRDFIN FAQ" />
          </div>
        </div>
      </section>

      {/* ── Accordion ── */}
      <section className="faq-accordion-section">
        <div className="faq-accordion-inner">
          {faqData.map((category, catIndex) => (
            <div key={catIndex} className="faq-group">

              <div className="faq-group-label">
                <span className="faq-group-num">0{catIndex + 1}</span>
                <h2 className="faq-group-title">{category.title}</h2>
              </div>

              <div className="faq-items-col">
                {category.items.map((item, itemIndex) => {
                  const key = `${catIndex}-${itemIndex}`;
                  const isOpen = !!openItems[key];
                  return (
                    <div key={itemIndex} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        className="faq-q-btn"
                        onClick={() => toggleItem(catIndex, itemIndex)}
                      >
                        <span>{item.question}</span>
                        <span className="faq-chevron">
                          <ChevronDown size={18} strokeWidth={2.5} />
                        </span>
                      </button>
                      <div className="faq-a-wrap" style={{ maxHeight: isOpen ? '300px' : '0' }}>
                        <p className="faq-a-text">{item.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="faq-cta">
        <div className="faq-cta-inner">
          <div className="faq-cta-text">
            <h2>Still have questions?</h2>
            <p>Our team is ready to help. Reach out and we'll get back to you within one business day.</p>
          </div>
          <div className="faq-cta-actions">
            <input type="email" placeholder="Enter your email" className="faq-cta-input" />
            <Link to="/contact" className="faq-cta-btn">Get in Touch</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default FAQPage;
