import ProductItem from './ProductItem';
import classes from './Products.module.css';
const DUMMY_PRODUCTS = [
  {
    id: 'p1',
    title: 'First book',
    price: 10,
    description: 'My first book'
  },
  {
    id: 'p2',
    title: 'Second book',
    price: 20,
    description: 'My second book'
  },
  {
    id: 'p3',
    title: 'Third book',
    price: 30,
    description: 'My third book'
  }
]

const Products = (props) => {
  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      <ul>{
        DUMMY_PRODUCTS.map((product) => (
          <ProductItem
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            description={product.description}
          />)
        )
      }
      </ul>
    </section>
  );
};

export default Products;
