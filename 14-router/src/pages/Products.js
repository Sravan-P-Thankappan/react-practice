import { Link } from "react-router-dom"

const PRODUCTS = [
    { id: 'p1', title: 'product 1' },
    { id: 'p2', title: 'product 2' },
    { id: 'p3', title: 'product 3' }
]

export default function Products() {
    return (
        <>
            <h3>Products</h3>
            <ul>
                {PRODUCTS.map((prod) => (
                    <li key={prod.id}>
                        <Link style={{ textDecoration: 'none' }} to={prod.id} >{prod.title}</Link>
                    </li>
                ))}
            </ul>
        </>

    )
}
