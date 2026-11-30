import Shop from "@/components/shop";
import { products } from "@/lib/products";

export default function Home() {
  return <Shop initialProducts={products} />;
}
