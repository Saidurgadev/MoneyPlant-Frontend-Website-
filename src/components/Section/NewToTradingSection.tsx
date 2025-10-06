import Image from "next/image";

export const NewToTradingSection = () => {
  return (
    <section
      className="
    w-full 
    max-w-[1778px] 
    rounded-[40px] 
  
    p-6 sm:p-8 md:p-12 lg:p-16 
    flex flex-col md:flex-row 
    items-center 
    mx-auto my-12
    relative
    border-2 border-about-heading opacity-100 bg-[var(--trading-background)]
  "
      style={{
        background: "var(--trading-background)",
      }}
    >
      {/* Left side - Image */}
      <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
        <Image
          src='/stockMarket.svg'
          alt="Trading app on phone"
          className="rounded-3xl shadow-none max-w-[280px] sm:max-w-[360px] md:max-w-[480px] lg:max-w-[600px]  -mt-18 sm:-mt-28 md:-mt-42 lg:-mt-42 w-full"
          width={600}
          height={600}
        />
      </div>

      {/* Right side - Text content */}

      <div className="w-full md:w-1/2 text-white px-4 sm:px-6 md:px-8 lg:px-12">
        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-normal mb-2 ">
          New to
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold mb-4 leading-tight">
          Trading?
        </h2>
        <p className="text-base sm:text-lg md:text-xl mb-6 max-w-full md:max-w-md lg:max-w-lg">
          Let our platform work for you: follow expert strategies and grow your
          portfolio with confidence.
        </p>
        <p className="text-sm sm:text-base md:text-lg mb-8 max-w-full md:max-w-lg">
          Learn from the best! Our software lets you follow top traders’ moves
          and copy their investment decisions for maximum returns with Money
          Plant.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            className="flex items-center justify-center font-normal shadow-md transition duration-300 hover:opacity-90 rounded-[40px] border border-secondary bg-trad-button text-trad-button-text w-[260px] h-[70px]"
          >
            Start Copying Trades
          </button>

          <button
            className="flex items-center justify-center font-semibold transition duration-300 hover:opacity-90 rounded-[50px] w-[260px] h-[70px] border border-white bg-transparent text-white"
          >
            Open Account
          </button>
        </div>
      </div>
    </section>
  );
};
