import { useEffect, useState } from "react";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: string;
  stock: string;
};

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // useEffect(() => {
  //   fetch("https://dummyjson.com/products")
  //     .then((res) => res.json())
  //     .then((data: Product[]) => {
  //       setProducts(data);
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching products:", err);
  //       setLoading(false);
  //     });
  // }, []);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products); // Access the 'products' field here
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  return (
    <div>
      {/* <div className="grid grid-cols-3 gap-12 m-4"> */}
      <div className="flex justify-center flex-wrap gap-[16px] m-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-amber-50 w-[344px] hover:bg-amber-100 rounded-md  cursor-pointer p-4"
          >
            <div>
              <div className="space-y-[16px]">
                <h1 className="text-2xl text-blue-400">{product.title}</h1>
                <p>{product.description}</p>
                <p className="font-semibold">Price:&nbsp;${product.price}</p>
                <div className="flex justify-start">
                  <p className="text-orange-600 font-bold">Category:</p>
                  <p>&nbsp;{product.category}</p>
                </div>

                <div className="flex justify-start">
                  <p className="text-cyan-400 font-bold">Rating:</p>
                  <p>&nbsp;{product.rating}</p>
                </div>
                <div className="flex justify-start">
                  <p className="text-green-500">Stock:</p>
                  <p>&nbsp;{product.stock}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
