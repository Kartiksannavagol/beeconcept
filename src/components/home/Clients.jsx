const LOGOS = [
  '/assets/l1-DaBMn2_c.png',
  '/assets/l2-CtjK267I.png',
  '/assets/l3-CY_AoROi.png',
  '/assets/l4-sumtvTH8.png',
  '/assets/l5-XzL69Zm6.png',
  '/assets/l6-L96vLuNx.png',
  '/assets/l7-B7oZGe5M.png',
  '/assets/l8-zbhQ1mGv.png',
];

export default function Clients() {
  return (
    <div id="clients">
      <div className="px-6 md:px-16 lg:px-24 py-4 bg-beebg">
        <h1 className="font-Poppins-Regular text-2xl md:text-3xl xl:text-4xl text-beetxt py-2 md:py-4">
          • Our Client
        </h1>
        <h1 className="font-Poppins-Medium text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-beetxt py-2">
          Brands that <br /> trust Us
        </h1>
      </div>

      <div className="relative overflow-hidden py-4 sm:py-8 md:py-16 bg-beebg">
        {/* Left fade */}
        <div className="absolute top-0 left-0 w-20 md:w-32 h-full bg-gradient-to-r from-beebg to-transparent z-10" />
        {/* Right fade */}
        <div className="absolute top-0 right-0 w-10 md:w-32 h-full bg-gradient-to-l from-beebg to-transparent z-10" />

        <div className="logos whitespace-nowrap relative group">
          <div className="logos-slide inline-block">
            {[...LOGOS, ...LOGOS].map((src, i) => (
              <img
                key={i}
                src={src}
                className="h-10 md:h-14 lg:h-20 mx-4 md:mx-7 lg:mx-10 inline-block"
                alt=""
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
