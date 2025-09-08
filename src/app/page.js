import Image from "next/image";
import Hero from "./componets/Hero";
import OurProducts from "./componets/OurProducts";



export default async function Home() {
  
  return (
    <div>
    <Hero></Hero>
    <OurProducts></OurProducts>
    </div>
  );
}
