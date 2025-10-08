"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedText from "@/components/helpers/AnimatedText";

const depositOptions = [
  {
    title: "Bank Wire Transfer",
    icon: (
      <Image
        src="/BankwireTransfer.png"
        alt="Bank Wire Transfer"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
    details: [
      "Currency: USD, EUR",
      "Minimum Deposit: 100 USD/EUR",
      "Fees/Commission: No Fees",
      "Processing Time: 2-4 Working Days",
    ],
  },
  {
    title: "Credit/Debit Card",
    icon: (
      <Image
        src="/visa.png"
        alt="visa"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
    details: [
      "Currency: EUR, USD",
      "Fees/Commission: 2.50%",
      "Processing Time: 24 Hours",
    ],
  },
  {
    title: "Alternative Payment",

    icon: (
      <Image
        src="/fasapay.png"
        alt="fasapay"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),

    details: [
      "Currency: EUR, USD",
      "Fees/Commission: No Commission",
      "Processing Time: 24 Hours",
    ],
  },
];

const WithdrawlOptionsSection: React.FC = () => {
  return (
    <section
      className="py-12 px-6 sm:px-12 md:px-20 lg:px-32 mt-20"
      style={{ color: "var(--subtext-color)" }}
    >
      <div className="max-w-6xl mx-auto text-center mb-10">
     
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-2 leading-snug text-center"
          style={{ color: "var(--heading-color)" }}
        >
          <AnimatedText text="WITHDRAWAL AT YOUR " />
          <span className="font-bold" style={{ color: "var(--primary-color)" }}>
            <AnimatedText text="CONVINIENCE" />
          </span>
        </h2>

        <p
          className="max-w-3xl mx-auto"
          style={{ color: "var(--subtext-color)" }}
        >
          Quick withdrawals is what every trader wants! Moneyplant provides easy
          and convenient methods for withdrawals.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        {depositOptions.map(({ title, icon, details }) => (
          <div
            key={title}
            className="rounded-lg p-6 flex flex-col items-center text-center"
            style={{ backgroundColor: "var(--card)" }}
          >
            <motion.h3
              className="text-lg font-semibold mb-2"
              style={{ color: "var(--primary-color)" }}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {title}
            </motion.h3>

            {icon}
            <ul
              className="text-sm mb-4 space-y-1 font-bold"
              style={{ color: "var(--subtext-color)", fontSize: "16px" }}
            >
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
         
             <motion.button
                          className="px-4 py-2 rounded font-semibold transition-shadow"
                          style={{
                            backgroundColor: "var(--primary-color)",
                            color: "var(--button-text-color)",
                          }}
                          whileHover={{
                            scale: 1.05,
                            boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
                          }}
                          whileTap={{ scale: 0.95, boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          Withdraw Fund
                        </motion.button>
          </div>
        ))}
      </div>

      <div
        className="max-w-6xl mx-auto mt-8 text-xs px-4 sm:px-0 font-semibold"
        style={{ color: "var(--subtext-color)", fontSize: "16px" }}
      >
        <p>
          <strong>IMPORTANT NOTE:</strong> Due to AML / CTF laws, Moneyplant FX
          Limited cannot deposit funds to third parties. All money withdrawn
          from your account must go to a bank account in the same name as your
          Moneyplant FX Limited trading account. Withdrawals made by Bank Wire
          Transfer usually take 3-5 working days to reach your account. Payments
          from Joint Bank Accounts are accepted if the trading account holder is
          one on the parties on the Bank Account. Deposits are processed
          instantly in case there is no need for additional verification.
          Moneyplant FX Limited is not liable for any transfer delays you may
          experience due to a disruption of service in the system of the payment
          processor. Please note that some issuing banks may not allow
          credit/debit card deposits. If impacted, please choose another option
          or contact your Account Service Manager for assistance.
        </p>
      </div>
    </section>
  );
};

export default WithdrawlOptionsSection;
