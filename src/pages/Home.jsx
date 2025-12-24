import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <>
      <div className="w-full h-full bg-white flex flex-col">
        <div>
          <Navbar />
        </div>
        <div className="flex flex-col items-center" >
          <h1 className="font-extrabold text-2xl">Shop Smart, Shop Fast</h1>
          <p>Best products at the best prices</p>
        </div>
        <section className="products w-full h-full">
          <div className="flex p-5">
            <ProductCard
              id="1" 
              title="Wireless Headphones"
              price="1999"
              image="https://th.bing.com/th/id/OIP.JA8YTHyXaMNDHgjabg-7EAHaIO?w=158&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
            />
          </div>
        </section>
      </div>
    </>
  );
}
