"use client";

import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"; // adjust path if needed

// Type for each FAQ item
interface FaqItem {
  question: string;
  answer: string;
}

// Props for the component (optional: default data can be used)
interface FaqAccordionProps {
  data?: FaqItem[];
}

// Default FAQ data
const defaultFaqs: FaqItem[] = [
  {
    question: " Why should I invest in precious metals trading?",
    answer: `There are multiple reasons why you should join the bandwagon of precious metals trading. Investors across the world call metal trading a ‘Safe-Haven’ as precious metals allow traders to hedge their investments against all kinds of market movements.
Be it Gold, Silver or other Platinum group metals, they are one of the best choices for traders looking for a good investment option. `,
  },
  {
    question: " Can I make profits by trading in precious metals?",
    answer: `The valuable and rare metals such as Gold, Silver, Platinum, Palladium and other similar elements are the preferred choice of investors looking to hedge their money while ensuring steady returns.
Gold trading has time and again proven to be the most trusted investment owing to the property of Gold retaining its value even in the toughest markets.
Industrial applications of the other industrial metals across sectors such as jewellery, automobiles, electrical and the like ensure sustained global demand.
This makes precious metal trading a highly profitable option for metal traders.
The one-word answer to your question is YES, you can make profits by trading precious metals in India provided that you make the right investment decisions and choose the right metal trading platform like MoneyPlant to help you start trading.`,
  },
  {
    question: "  What are base metals and what are precious metals?",
    answer: `Metals such as Zinc, Copper, Lead, Nickel etc. are some of the most prominently traded base metals by base metal traders. Commonly occurring mining stocks, base metals corrode, tarnish, oxidize or change their chemical make-up when they come in contact with other elements. They are used for making alloys as well as in various industrial applications.
Silver, Gold, Palladium and Platinum are precious, rarely occurring metals in nature that contain an inherent value. They are widely used in the manufacture of jewellery and other precious decorative items. These metals have also been used as currency and are considered safe-haven investments due to them time and again being proved as free of risks related to market changes and economic instability.`,
  },
   {
    question: " Which is the best precious metal investing option?",
    answer:
      `Gold is considered to be the most investment-friendly metal. The intrinsic value of gold in decorative jewellery is globally accepted. Owing to the intrinsic properties of this metal, gold also finds an important place in extensive industrial applications.
Check out the Platinum prices and start platinum trading or silver trading or gold trading as gold emerges as the clear winner as the best precious metal investing option.`,
  },
   {
    question: " How do I start trading in precious metals?",
    answer:
      `To begin trading in precious metals, you will need to create a Spread Betting or trading CFDS account. Explore futures, spot and options trading modes for your investment transactions. You can also invest your money into stocks of companies that produce precious metals with gold and silver trading.
`,
  },
   {
    question: "Why start trading precious metals with MoneyPlant?",
    answer:
     `The perfect combination of diversity, flexibility and safety, Money Plant puts you on the path of growth and profitability in your commodities trading journey. Being the best gold trading platform, we let you select your preferred`,
  },
];

const FaqAccordion: React.FC<FaqAccordionProps> = ({ data }) => {
  const faqs = data || defaultFaqs;

  return (
    <section className="mt-16 px-4">
      <h1
        className="text-4xl font-extrabold text-center mb-10 font-inter"
        style={{ color: "var(--heading-color)" }}
      >
        FAQs
      </h1>

      <Accordion
        type="single"
        collapsible
        className="w-full max-w-3xl mx-auto space-y-4"
      >
        {faqs.map((item, index) => (
          <AccordionItem key={index} value={`item-${index + 1}`}>
            <AccordionTrigger
              className="text-left font-medium text-lg"
              style={{ color: "var(--heading-color)" }}
            >
              {item.question}
            </AccordionTrigger>
            <AccordionContent>
              <p
                className="text-sm mt-2"
                style={{ color: "var(--subtext-color)" }}
              >
                {item.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

export default FaqAccordion;
