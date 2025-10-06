import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <section
      className="w-full py-12 bg-[var(--footer-bg)]"
      style={{
        background: "(var(--footer-bg))",
      }}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 items-start">
        {/* Left Content (3/4) */}
        <div className="lg:col-span-3 space-y-10 px-6 md:px-12 lg:px-16">
          {/* Company Info */}
          <div>
            <h3 className="font-['Cabinet_Grotesk_Variable] font-bold text-2xl md:text-3xl xl:text-[32px] leading-[100%] mb-4 text-primary">
              Company Information:
            </h3>
            <p className="text-base md:text-lg text-secondary leading-relaxed">
              This website (www.moneyplantfx.com) is operated by Moneyplant FX
              LTD, a company registered under the laws of Comoros Union with the
              company registered number HT00324030 and registered address at
              Bonovo Road, Fomboni, Island of Moheli, P.B 1257, Comoros.
            </p>
          </div>

          {/* Risk Warning */}
          <div>
            <h3 className="font-['Cabinet_Grotesk_Variable] font-bold text-2xl md:text-3xl xl:text-[32px] leading-[100%] mb-4 text-primary">
              Risk Warning:
            </h3>
            <p className="text-base md:text-lg text-secondary leading-relaxed">
              Trading in Forex/CFDs and other derivatives is highly speculative
              and involves a high level of risk. You may lose your entire
              capital. These products may not be suitable for everyone and you
              should ensure you understand the risks involved. Seek independent
              advice if necessary. Only speculate with money that you can afford
              to lose. Nothing in this site should be read or construed as
              constituting advice on the part of MONEYPLANT FX LTD or any of its
              affiliates, directors, officers or employees.
            </p>
          </div>

          {/* Regional Restrictions */}
          <div>
            <h3 className="font-['Cabinet_Grotesk_Variable] font-bold text-2xl md:text-3xl xl:text-[32px] leading-[100%] mb-4 text-primary">
              Regional Restrictions:
            </h3>
            <p className="text-base md:text-lg text-secondary leading-relaxed">
              Forex Trading are not allowed in some countries, before investing
              your money, make sure whether your country is allowing this or
              not. Moneyplant FX LTD does not provide services for
              citizens/residents of the United States, Cuba, Iraq, Myanmar,
              North Korea, Sudan. The services of Moneyplant FX LTD are not
              intended for distribution to, or use by, any person in any country
              or jurisdiction where such distribution or use would be contrary
              to local law or regulation.
            </p>
          </div>
        </div>

      {/* Right Content (1/4) */}
        <div className="lg:col-span-1 flex justify-center lg:justify-end px-6 md:px-12 lg:px-0">
          <Image
            src='/exchangeTrading.svg'
            alt="Disclaimer Illustration"
            className="object-contain opacity-100 
                       w-[250px] sm:w-[320px] md:w-[380px] lg:w-[420px] xl:w-[462px] 
                       h-auto max-h-[449px]"
            width={462}
            height={449}
          />
        </div>
      </div>
    </section>
  );
};

export default Footer;
