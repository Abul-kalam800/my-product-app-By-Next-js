"use client";

export default function ProductAddForm() {
  const handleAddProduct = async (e) => {
    e.preventDefault();
    const productname = e.target.productname.value;
    const producDes = e.target.productdescription.value;
    const payload = {productname,producDes}
    console.log(payload)
    const res =await fetch('http://localhost:3000/api/items',{
        method:"POST",
        body:JSON.stringify(payload),
        headers:{
            "Content-type":'application/json'

        }
    })
    const result =await res.json();
    console.log(result)
  };
  return (
    <>
      <h1 className="text-3xl text-center my-5 font-bold">Add Product</h1>
      <form
        onSubmit={handleAddProduct}
        className="flex flex-col w-md  mx-auto my-10 "
      >
        <input
          type="text"
          name="productname"
          placeholder="Product name"
          className="w=full block bg-gray-700 mb-5 p-3"
        />
        <input
          type="text"
          name="productdescription"
          placeholder="Product Descreption"
          className="w=full block bg-gray-700 p-3"
        />
        <button type="submit" className="mt-4 w-full bg-gray-800 p-3">
          Submit
        </button>
      </form>
    </>
  );
}
