function ShopBanner() {
  return (
    <section
      className="h-[420px] bg-cover bg-center flex items-center justify-center "
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1511381939415-e44015466834?w=1600')",
      }}
    >
      <div className="bg-black/60 w-full h-full flex flex-col justify-center items-center text-white">

        <h1 className="text-6xl font-bold">
          Our Chocolate Collection
        </h1>

        <p className="mt-5 text-xl">
          Discover handcrafted luxury chocolates made with the finest Belgian cocoa.
        </p>

      </div>
    </section>
  );
}

export default ShopBanner;