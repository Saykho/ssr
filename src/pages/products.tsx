const ProductsPage = ({ products }) => {
    return (
        <div className="products-container">
            {products.map((product) => (
                <div key={product.id}>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                </div>
            ))}
        </div>
    );
};

export default ProductsPage;