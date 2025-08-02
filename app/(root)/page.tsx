import ProductList from "@/components/shared/product/product-list";
import sampleData from "@/db/sample-data";
console.log(sampleData.products);
const Homepage = () => {
  return (
    <>
      <ProductList
        data={sampleData.products}
        title="Newest Arrivals"
        limit={4}
      />
    </>
  );
};

export default Homepage;
